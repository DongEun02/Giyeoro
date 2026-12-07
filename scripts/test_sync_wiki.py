import importlib.util
import json
from pathlib import Path
import tempfile
import unittest

spec = importlib.util.spec_from_file_location('sync_wiki', Path(__file__).with_name('sync-wiki.py'))
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)


class WikiSyncTest(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.source = Path(self.temp.name) / 'source'
        self.target = Path(self.temp.name) / 'target'
        self.source.mkdir()
        self.target.mkdir()
        (self.source / 'Home.md').write_text('New home')

    def test_updates_pages_removes_only_previously_managed_pages_and_is_repeatable(self):
        (self.target / 'Home.md').write_text('Old home')
        (self.target / 'Manual.md').write_text('Keep this')
        (self.source / 'Old.md').write_text('Temporary page')
        module.sync(self.source, self.target)
        (self.source / 'Old.md').unlink()
        module.sync(self.source, self.target)
        module.sync(self.source, self.target)
        self.assertEqual((self.target / 'Home.md').read_text(), 'New home')
        self.assertEqual((self.target / 'Manual.md').read_text(), 'Keep this')
        self.assertFalse((self.target / 'Old.md').exists())

    def test_invalid_manifest_cannot_delete_outside_wiki(self):
        outside = Path(self.temp.name) / 'Outside.md'
        outside.write_text('Keep this')
        (self.target / module.MANIFEST).write_text(json.dumps(['../Outside.md']))
        with self.assertRaises(ValueError):
            module.sync(self.source, self.target)
        self.assertTrue(outside.exists())

    def test_missing_home_refuses_sync(self):
        (self.source / 'Home.md').unlink()
        with self.assertRaises(ValueError):
            module.sync(self.source, self.target)
        self.assertEqual(list(self.target.iterdir()), [])

    def test_symlink_destination_is_rejected_before_any_write(self):
        outside = Path(self.temp.name) / 'Outside.md'
        outside.write_text('Keep this')
        (self.target / 'Home.md').symlink_to(outside)
        with self.assertRaises(ValueError):
            module.sync(self.source, self.target)
        self.assertEqual(outside.read_text(), 'Keep this')


if __name__ == '__main__':
    unittest.main()

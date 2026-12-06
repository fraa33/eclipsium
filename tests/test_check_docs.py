import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'scripts'))
from check_docs import check


class DocumentationLinksTest(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        (self.root / 'docs').mkdir()
        (self.root / 'docs' / 'hello world.md').write_text('# Hello', encoding='utf-8')

    def write(self, text):
        (self.root / 'README.md').write_text(text, encoding='utf-8')

    def test_existing_encoded_and_root_relative_links(self):
        self.write('[a](docs/hello%20world.md#hello) [b](/docs/hello%20world.md)')
        self.assertEqual(check(self.root), [])

    def test_missing_link_and_image(self):
        self.write('[missing](absent.md)\n![image](absent.png)')
        self.assertEqual(check(self.root), ['README.md:1: absent.md', 'README.md:2: absent.png'])

    def test_external_and_anchor_links_are_ignored(self):
        self.write('[web](https://example.test/x) [anchor](#hello) [email](mailto:a@example.test)')
        self.assertEqual(check(self.root), [])

    def test_fenced_code_is_ignored(self):
        self.write('```md\n[x](absent.md)\n```\n~~~\n[x](absent.md)\n~~~')
        self.assertEqual(check(self.root), [])

    def test_escape_from_repository_is_rejected(self):
        self.write('[outside](../)')
        self.assertEqual(check(self.root), ['README.md:1: ../'])

    def test_parent_relative_link_in_nested_document(self):
        self.write('# Index')
        (self.root / 'docs' / 'guide.md').write_text('[index](../README.md)', encoding='utf-8')
        self.assertEqual(check(self.root), [])


if __name__ == '__main__':
    unittest.main()

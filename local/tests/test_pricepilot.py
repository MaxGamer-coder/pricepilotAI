import json, pathlib, sys, unittest
from decimal import Decimal
from unittest.mock import patch
sys.path.insert(0,str(pathlib.Path(__file__).resolve().parents[1]))
import pricepilot as p
class Tests(unittest.TestCase):
    def test_price(self):
        self.assertEqual(p.zar('R\u00a05\u00a0395,00'),Decimal('5395'))
        self.assertIsNone(p.zar('$500'))
    def test_variant(self):
        q='Samsung Galaxy S23 128GB'
        for t in ['Samsung Galaxy S23 FE 128GB','Samsung Galaxy S23 Ultra 128GB','Samsung Galaxy S23 256GB','Samsung Galaxy S23 128GB case','Samsung Galaxy S23']:
            self.assertFalse(p.match(q,t))
        self.assertTrue(p.match(q,'Samsung Galaxy S23 128 GB 5G'))
    def test_replay(self):
        d=json.loads((pathlib.Path(__file__).resolve().parents[1]/'examples/za-s23.json').read_text())
        r=p.compare(d,'Samsung Galaxy S23 128GB',Decimal(6000))
        self.assertEqual(len(r['candidates']),1)
        self.assertEqual(r['candidates'][0]['merchant'],'Cash Converters')
        self.assertEqual(r['candidates'][0]['total'],'unknown')
        self.assertEqual(len(r['excluded']),39)
    def test_duplicate_and_budget(self):
        x={'title':'Samsung Galaxy S23 128GB','source':'Store','price':'R 5 000,00'}
        r=p.compare({'shopping':[x,x,dict(x,price='R 7 000,00')]},x['title'],Decimal(6000))
        self.assertEqual(len(r['candidates']),1)
        self.assertEqual(r['candidates'][0]['link_type'],'missing')
    def test_live_mock(self):
        with patch.dict('os.environ',{'SERPER_API_KEY':'fake'}), patch('urllib.request.urlopen') as url:
            url.return_value.__enter__.return_value.read.return_value='{"shopping":[]}'
            self.assertEqual(p.live('phone'),{'shopping':[]})
            req=url.call_args.args[0]
            self.assertEqual(json.loads(req.data)['gl'],'za')
            self.assertEqual(req.full_url,'https://google.serper.dev/shopping')
if __name__=='__main__': unittest.main()

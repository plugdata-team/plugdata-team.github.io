
rm -rf book

npx gitbook install
npx honkit build

mv _book book

python3 postprocess.py

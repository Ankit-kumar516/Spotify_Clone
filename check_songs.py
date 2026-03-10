import os
for f in os.listdir('songs'):
    with open(os.path.join('songs', f), 'rb') as fh:
        print(f, fh.read(16))

// Go to Source: the line of the block the context menu is opened on; between blocks, of the one above
// test/chrome.sh test/menu-line.md test/menu-line.js  ->  "menu lines ok"
setTimeout(() => { try {
	const c = document.getElementById('c'), bad = [];
	const open = (el, y) => { el.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, clientX: 5, clientY: y ?? 0 })); return menuLine(); };
	const is = (name, got, want) => { if (got !== want) bad.push(`${name}: ${got}, not ${want}`); };
	const box = s => c.querySelector(s).getBoundingClientRect();
	is('no menu yet', menuLine(), 0);
	is('paragraph', open(c.querySelector('p')), 2);
	is('list item', open(c.querySelectorAll('li')[1]), 5);
	is('table cell', open(c.querySelector('td')), 9);
	is('code', open(c.querySelector('pre code')), 11);
	is('above the first block', open(document.body, box('h1').top - 1), 0);
	is('below the paragraph', open(document.body, box('p').bottom + 1), 2);
	is('below the folded callout', open(document.body, box('details').bottom + 1), 16);
	is('page end', open(document.body, 100000), 19);
	document.title = bad.length ? bad.join('; ') : 'menu lines ok';
} catch (e) { document.title = 'ERR ' + e; } }, 3000);

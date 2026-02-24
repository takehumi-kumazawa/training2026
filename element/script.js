const btn = document.getElementById('child-button');

btn.addEventListener('click', () => {
    // 親のnodeを取得
    const parent = btn.parentNode;

    parent.style.backgroundColor = '#fff9c4';
    parent.style.borderColor = '#fbc02d';
    parent.querySelector('h3').textContent = '親要素のスタイルを変更しました！';

    /* 以下、子要素・兄弟要素等の取得サンプル */

    // 親要素の子要素のnodeを取得
    const parentChildNodes = parent.childNodes;
    console.log(parentChildNodes);

    // 親要素の子要素の2番目のnodeを取得
    const parentSecondNode = parentChildNodes[1];
    console.log(parentSecondNode.textContent);

    // 同じ階層の前のnodeを取得
    const previousSibling = btn.previousSibling;
    console.log(previousSibling.textContent);

    // 親のelementを取得
    const parentElement = btn.parentElement;

    // 親要素の子要素のelementを取得
    const parentChildElements = parentElement.children;
    console.log(parentChildElements);

    // 親要素の子要素の2番目のelementを取得
    const parentSecondElement = parentChildElements[1];
    console.log(parentSecondElement.textContent);

    // 同じ階層の前のelementを取得
    const previousElementSibling = btn.previousElementSibling;
    console.log(previousElementSibling.textContent);
});

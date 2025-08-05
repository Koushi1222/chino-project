// 即時実行関数でスコープを分ける
(() => {
  // 要素の取得 
  const toggleButton = document.getElementById('dark-mode-toggle');

  // ボタンがクリックされた時の処理を定義する関数 
  function toggleDarkMode() 
  {
    // bodyのクラスを切り替える
    document.body.classList.toggle('dark-mode');

    // ボタンのテキストを現在のモードに合わせて変更する
    if (document.body.classList.contains('dark-mode')) {
      toggleButton.textContent = 'ライトモードに切り替える';
    } else {
      toggleButton.textContent = 'ダークモードに切り替える';
    }
  }

  // ボタンにクリックイベントを追加 
  toggleButton.addEventListener('click', toggleDarkMode);
})();
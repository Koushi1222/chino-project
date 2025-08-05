// DOMの読み込みが完了したら実行する
document.addEventListener('DOMContentLoaded', () => {

    // 表示する4つのスポットのデータ配列
    const spots = [
        {
            name: '立石公園',
            img: 'img/立石公園.png',
            category: '絶景スポット'
        },
        {
            name: '車山高原',
            img: 'img/車山.png',
            category: '高原アクティビティ'
        },
        {
            name: '御射鹿池',
            img: 'img/御射鹿池.png',
            category: '神秘の池'
        },
        {
            name: '八ヶ岳',
            img: 'img/八ヶ岳.png',
            category: '登山・トレッキング'
        }
    ];

    // HTMLからリストを表示させるためのul要素を取得
    const spotList = document.getElementById('spot-list');

    // spotList要素が存在する場合のみ、以下の処理を実行する
    if (spotList) {
        // spots配列の各要素をループ処理
        for (const spot of spots) {
            // テンプレートリテラルを使って、各スポットのHTMLコンテンツを作成
            const content = `
                <li>
                    <div class="menu-card">
                        <img src="${spot.img}" alt="${spot.name}">
                        <p class="name">${spot.name}</p>
                        <p class="price">${spot.category}</p> 
                    </div>
                </li>
            `;
            // 作成したHTMLをリストの末尾に追加
            spotList.insertAdjacentHTML('beforeend', content);
        }
    }
});
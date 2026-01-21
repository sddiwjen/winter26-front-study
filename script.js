document.addEventListener('DOMContentLoaded', () => {
    // 1. 데이터 (기존과 동일)
    const musicData = {
        "1": {
            title: "city boy",
            artist: "kanegi.",
            recommendations: ["probably", "sip of your name"],
            img: "assets/cityboy.jpg",
            link: "https://youtu.be/GjlHIREe-bw?si=0WgBj92rHJITRYok"
        },
        "2": {
            title: "첫 눈에 널 사랑할 수는 없었을까",
            artist: "can't be blue",
            recommendations: ["dim,", "상사화"],
            img: "assets/첫눈에널사랑할수는없었을까.jpg",
            link: "https://youtu.be/z9Vh2z89A2Y?si=tGuQSv5PN8Q31WaA"
        },
        "3": {
            title: "Goosebumps",
            artist: "ZEROBASEONE",
            recommendations: ["MELTING POINT", "Out of Love"],
            img: "assets/goosebumps.jpg",
            link: "https://youtu.be/CfSdxvS-3SM?si=dyalNviuOiV4KsUP"
        },
        "4": {
            title: "불씨",
            artist: "김푸름",
            recommendations: ["빛"],
            img: "assets/불씨.jpg",
            link: "https://youtu.be/ivxTMBRMD_k?si=j9XjlzqCMQECUu9q"
        },
        "5": {
            title: "Rececar",
            artist: "izna",
            recommendations: ["FAKE IT", "빗속에서"],
            img: "assets/rececar.jpg",
            link: "https://youtu.be/75d5XI3nbLk?si=262jYkk0diFQNq8u"
        }
    };

    const songItems = document.querySelectorAll('.song-item');

    const defaultMsg = document.getElementById('default-msg');
    const detailContent = document.getElementById('detail-content');

    const artistLink = document.getElementById('artist-link');
    const detailImg = document.getElementById('detail-img');
    const detailArtist = document.getElementById('detail-artist');
    const detailDesc = document.getElementById('detail-desc');
    const detailRecList = document.getElementById('detail-rec-list');

    songItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const id = e.currentTarget.getAttribute('data-id');
            const data = musicData[id];

            if (data) {
                updatePanel(data);
            }
            else {
                console.log("데이터가 없습니다.");
            }
        });
    });

    function updatePanel(data) {
        defaultMsg.classList.add('hidden');
        detailContent.classList.remove('hidden');

        detailArtist.textContent = data.title;
        detailArtist.style.fontSize = "1.8rem";

        detailDesc.textContent = `${data.artist}`;
        detailDesc.style.color = "#aaa";

        detailImg.src = data.img ? data.img : 'assets/black.png'
        artistLink.href = data.link ? data.link : '#';

        detailRecList.innerHTML = '';

        if (data.recommendations) {
            data.recommendations.forEach(song => {
                const li = document.createElement('li');
                li.innerHTML = `🎵 ${song}`;
                li.style.marginBottom = "5px";
                detailRecList.appendChild(li);
            });
        }

        detailContent.style.animation = 'none';
        detailContent.offsetHeight;
        detailContent.style.animation = 'fadeIn 0.5s ease-out';
    }

    const style = document.createElement('style');
    style.innerHTML = `
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
    `;
    document.head.appendChild(style);
});
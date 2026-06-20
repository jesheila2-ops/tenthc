(function() {
  var cur = 0;
  var pages = ['p0','p1','p2','p3','p4','p5'];

  // Unlock
  document.getElementById('unlockBtn').addEventListener('click', function() {
    var password = document.getElementById('passwordInput').value;

    if (password === "0512") {
      document.getElementById("bgMusic").play();
      document.getElementById('passwordPage').classList.remove('active');
      document.getElementById('p0').classList.add('active');
      document.querySelector('.page-dots').style.display = 'flex';
    } else {
      document.getElementById('passwordMessage').textContent = "Wrong password ❤️";
    }
  });

  function goTo(n) {
    document.getElementById(pages[cur]).classList.remove('active');
    document.querySelector('.dot[data-page="' + cur + '"]').classList.remove('active');
    cur = n;
    document.getElementById(pages[cur]).classList.add('active');
    document.querySelector('.dot[data-page="' + cur + '"]').classList.add('active');
  }

  // Navigation buttons
  document.getElementById('envBtn').addEventListener('click', function(){ goTo(1); });
  document.getElementById('annivNext').addEventListener('click', function(){ goTo(2); });
  document.getElementById('flowersBack').addEventListener('click', function(){ goTo(2); });
  document.getElementById('flowersNext').addEventListener('click', function(){ goTo(4); });
  document.getElementById('miaBack').addEventListener('click', function(){ goTo(3); });
  document.getElementById('miaNext').addEventListener('click', function(){ goTo(5); });
  document.getElementById('songBack').addEventListener('click', function(){ goTo(4); });

  document.querySelectorAll('.dot').forEach(function(d) {
    d.addEventListener('click', function() {
      goTo(parseInt(d.getAttribute('data-page')));
    });
  });

  // Petals
  var emojis = ['🌹','🌸','🌺','❤️','🩷'];
  var pc = document.getElementById('petals');

  for (var i = 0; i < 12; i++) {
    var p = document.createElement('div');
    p.className = 'petal';
    p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    p.style.left = (Math.random() * 100) + 'vw';
    p.style.fontSize = (11 + Math.random() * 13) + 'px';
    p.style.animationDuration = (7 + Math.random() * 10) + 's';
    p.style.animationDelay = (Math.random() * 14) + 's';
    pc.appendChild(p);
  }

  // Floating hearts
  function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "💗";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (3 + Math.random() * 3) + "s";
    heart.style.fontSize = (12 + Math.random() * 20) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 6000);
  }

  setInterval(createHeart, 400);

 // Single letter — replace the content inside the <p> tags with your long letter
const letterContent = `<p><span class="dropcap-v2">H</span>ey love, Happy Father's Day ❤️ I'm so sorry I'm not with you right now to celebrate Father's Day together. I wish I could be there to hug you and spend this special day with you because you truly deserve to feel appreciated and loved today.</p>

<p>But I just want you to know that me and Mia love you so much 🥰❤️ and we're so lucky to have you in our lives. I'm so lucky to be your partner, and Mia is so lucky to have you as her father.</p>

<p>We've been together for almost 3 years now, and through all that time I've seen how much effort, love, patience, and care you give to Mia. I've seen how you try your best, how you show up, and how much you care even in little things. Those things never go unnoticed.</p>

<p>Watching you with Mia makes my heart feel full because I know she has someone who truly loves her and wants the best for her. Not everyone gets to have a father who gives his time, support, and love the way you do. ❤️🥰</p>

<p>Thank you for everything you do for us. Thank you for your sacrifices, your understanding, your hard work, and for always trying even when things are not easy. Thank you for making us feel safe, loved, and cared for. Iloveyou.</p>

<p>You make me excited for our future because if you love Mia this much now, I know our future will be filled with love too. I know we'll be lucky because the father of our family is you.</p>

<p>Please never doubt how appreciated you are. Even if we're not together today, I hope you feel how proud we are of you and how thankful we are to have you.</p>

<p>Happy Father's Day again, love ❤️ We love you endlessly and we can't wait to celebrate together soon. Enjoy your day and remember that today is also about celebrating the amazing father and person that you are.</p>

<p>Love, Me & Mia 🥰❤️</p>`;

  const bodyEl = document.getElementById('letter-body');
  bodyEl.innerHTML = letterContent;

  // Continue button goes to next page
  document.getElementById('letterContinue').addEventListener('click', function(){ goTo(3); });
  document.getElementById('letterBack').addEventListener('click', function(){ goTo(1); });

  // Mia's note is now a photo + "I love you" design (see #miaPhotoImg / #miaLoveText)

  // YouTube player with thumbnail fallback
  const SONG_VIDEO_ID = 'eQzcHDAbfm8';
  const playerWrap = document.getElementById('songPlayerWrap');
  const songFallback = document.getElementById('songFallback');
  const songFallbackLink = document.getElementById('songFallbackLink');

  const showSongFallback = () => {
    playerWrap.style.display = 'none';
    songFallback.style.backgroundImage =
      `url(https://img.youtube.com/vi/${SONG_VIDEO_ID}/hqdefault.jpg)`;
    if (songFallbackLink)
      songFallbackLink.href = `https://www.youtube.com/watch?v=${SONG_VIDEO_ID}`;
    songFallback.hidden = false;
  };

  const ytTag = document.createElement('script');
  ytTag.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(ytTag);

  window.onYouTubeIframeAPIReady = function () {
    new YT.Player('songPlayer', {
      width: '100%',
      height: '180',
      videoId: SONG_VIDEO_ID,
      playerVars: { rel: 0 },
      events: { onError: showSongFallback }
    });
  };

  setTimeout(() => {
    if (!window.YT || !window.YT.Player) showSongFallback();
  }, 4000);

  // Edit
  document.getElementById('editBtn').addEventListener('click', function() {
    document.getElementById('eEnvTitle').value = document.getElementById('envTitle').textContent;
    document.getElementById('eLetter').value = bodyEl.innerText;
    document.getElementById('eR1').value = document.getElementById('r1').textContent;
    document.getElementById('eR2').value = document.getElementById('r2').textContent;
    document.getElementById('eR3').value = document.getElementById('r3').textContent;
    document.getElementById('eR4').value = document.getElementById('r4').textContent;
    document.getElementById('eMiaPhoto').value = document.getElementById('miaPhotoImg').getAttribute('src');
    document.getElementById('eMiaLove').value = document.getElementById('miaLoveText').textContent;
    document.getElementById('eSongCaption').value = document.getElementById('songCaption').textContent;
    document.getElementById('editOverlay').classList.add('open');
  });

  document.getElementById('cancelEdit').addEventListener('click', function() {
    document.getElementById('editOverlay').classList.remove('open');
  });

  document.getElementById('saveEdit').addEventListener('click', function() {
    document.getElementById('envTitle').textContent =
      document.getElementById('eEnvTitle').value;

    // Save the edited letter as plain text wrapped in paragraphs
    const edited = document.getElementById('eLetter').value;
    bodyEl.innerHTML = '<p>' + edited.replace(/\n\n+/g, '</p><p>').replace(/\n/g, '<br>') + '</p>';

    document.getElementById('r1').textContent = document.getElementById('eR1').value;
    document.getElementById('r2').textContent = document.getElementById('eR2').value;
    document.getElementById('r3').textContent = document.getElementById('eR3').value;
    document.getElementById('r4').textContent = document.getElementById('eR4').value;

    // Save the edited Mia photo filename and "I love you" text
    document.getElementById('miaPhotoImg').setAttribute('src', document.getElementById('eMiaPhoto').value);
    document.getElementById('miaLoveText').textContent = document.getElementById('eMiaLove').value;

    document.getElementById('songCaption').textContent =
      document.getElementById('eSongCaption').value;

    document.getElementById('editOverlay').classList.remove('open');
  });

})();
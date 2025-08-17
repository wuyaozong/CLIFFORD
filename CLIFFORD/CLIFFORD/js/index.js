$(function () {
  const showToast = (toastText = "Copy Success") => {
    // $("#m-toast-inner-text").text(toastText);
    // $('#m-toast-pop').fadeIn();
    // setTimeout(function () {
    //     $('#m-toast-pop').fadeOut();
    // }, 1000);
    window.alert(toastText)
  }
  $('.twitter').on('click', function () {
    let url = "https://x.com/Clifford_CTO";
    const a = document.createElement('a');
    a.href = url;
    a.target = "_blank";  // 新标签页打开可防止来源被追踪
    a.rel = "noopener noreferrer";  // 防止传递 referrer
    document.body.appendChild(a);
    a.click();
  });
  $('.join_us').on('click', function () {
    let url = "https://t.me/Cliffordbsc";
    const a = document.createElement('a');
    a.href = url;
    a.target = "_blank";  // 新标签页打开可防止来源被追踪
    a.rel = "noopener noreferrer";  // 防止传递 referrer
    document.body.appendChild(a);
    a.click();
  });
  $('.buy_now').on('click', function () {
    let url = "https://pancakeswap.finance/swap?inputCurrency=BNB&outputCurrency=0x9cb3ab4fb21cf910da2ce6800753dbd866784444";
    const a = document.createElement('a');
    a.href = url;
    a.target = "_blank";  // 新标签页打开可防止来源被追踪
    a.rel = "noopener noreferrer";  // 防止传递 referrer
    document.body.appendChild(a);
    a.click();
  });
  $('.show_more').on('click', function () {
    let url = "https://t.me/CliffordPicture";
    const a = document.createElement('a');
    a.href = url;
    a.target = "_blank";  // 新标签页打开可防止来源被追踪
    a.rel = "noopener noreferrer";  // 防止传递 referrer
    document.body.appendChild(a);
    a.click();
  });
  $('.four_link').on('click', function () {
    let url = "https://four.meme/zh-TW/token/0x9cb3ab4fb21cf910da2ce6800753dbd866784444";
    const a = document.createElement('a');
    a.href = url;
    a.target = "_blank";  // 新标签页打开可防止来源被追踪
    a.rel = "noopener noreferrer";  // 防止传递 referrer
    document.body.appendChild(a);
    a.click();
  });
  $('.dextools_link').on('click', function () {
    let url = "https://www.dextools.io/app/cn/bnb/pair-explorer/0xe45f482b86cc979a6a28f6725e8fe2e5150dc985";
    const a = document.createElement('a');
    a.href = url;
    a.target = "_blank";  // 新标签页打开可防止来源被追踪
    a.rel = "noopener noreferrer";  // 防止传递 referrer
    document.body.appendChild(a);
    a.click();
  });
  $('.bnb_link').on('click', function () {
    let url = "https://bscscan.com/token/0x9cb3ab4fb21cf910da2ce6800753dbd866784444";
    const a = document.createElement('a');
    a.href = url;
    a.target = "_blank";  // 新标签页打开可防止来源被追踪
    a.rel = "noopener noreferrer";  // 防止传递 referrer
    document.body.appendChild(a);
    a.click();
  });
  $('.wellet_link').on('click', function () {
    let url = "https://web3.okx.com/";
    const a = document.createElement('a');
    a.href = url;
    a.target = "_blank";  // 新标签页打开可防止来源被追踪
    a.rel = "noopener noreferrer";  // 防止传递 referrer
    document.body.appendChild(a);
    a.click();
  });
  $('.binance_link').on('click', function () {
    let url = "https://www.binance.com/en/binancewallet";
    const a = document.createElement('a');
    a.href = url;
    a.target = "_blank";  // 新标签页打开可防止来源被追踪
    a.rel = "noopener noreferrer";  // 防止传递 referrer
    document.body.appendChild(a);
    a.click();
  });
  $('.tp_link').on('click', function () {
    let url = "https://www.tokenpocket.pro/";
    const a = document.createElement('a');
    a.href = url;
    a.target = "_blank";  // 新标签页打开可防止来源被追踪
    a.rel = "noopener noreferrer";  // 防止传递 referrer
    document.body.appendChild(a);
    a.click();
  });
  $('.dex_link').on('click', function () {
    let url = "https://dexscreener.com/bsc/0xe45f482b86cc979a6a28f6725e8fe2e5150dc985";
    const a = document.createElement('a');
    a.href = url;
    a.target = "_blank";  // 新标签页打开可防止来源被追踪
    a.rel = "noopener noreferrer";  // 防止传递 referrer
    document.body.appendChild(a);
    a.click();
  });
  $('.ave_link').on('click', function () {
    let url = "https://ave.ai/token/0x9cb3ab4fb21cf910da2ce6800753dbd866784444-bsc";
    const a = document.createElement('a');
    a.href = url;
    a.target = "_blank";  // 新标签页打开可防止来源被追踪
    a.rel = "noopener noreferrer";  // 防止传递 referrer
    document.body.appendChild(a);
    a.click();
  });
  $('.grid_box img').hover(
    function () { // 鼠标移入
      $(this).addClass('hover-zoom');
    },
    function () { // 鼠标移出
      $(this).removeClass('hover-zoom');
    }
  );
  $('.info_content_copy').on('click', function () {
    // let content = $(".info_content_link_copy").find('span').text();
    let content = "0x9cb3ab4fb21cf910da2ce6800753dbd866784444";
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(content)
        .then(function () {
          showToast("Copy Success");
        })
        .catch(function () {
          copyOld(content);
        });
    } else {
      copyOld(content);
    }
    function copyOld(text) {
      var tempInput = document.createElement('input');
      document.body.appendChild(tempInput);
      tempInput.value = text;
      tempInput.select();
      tempInput.setSelectionRange(0, tempInput.value.length);
      try {
        var successful = document.execCommand('copy');
        if (successful) {
          showToast("Copy Success");
        } else {
          showToast("Copy Error");
        }

      } catch (err) {
        showToast("Copy Error");
      }
      document.body.removeChild(tempInput);
    }
  });
  $("#copy").on("click", function () {


    var qq = document.getElementById("qq_num").innerText;
    var oInput = document.createElement('input');
    oInput.value = qq;
    document.body.appendChild(oInput);
    oInput.select();
    document.execCommand("Copy");
    oInput.className = 'oInput';
    oInput.style.display = 'none';
  })
});

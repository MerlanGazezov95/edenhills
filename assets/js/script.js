// document.addEventListener('DOMContentLoaded', () => {
//   const items = document.querySelectorAll('.accordion-item');

//   items.forEach(item => {
//     const header = item.querySelector('.accordion-header');
//     const content = item.querySelector('.accordion-content');

//     header.addEventListener('click', () => {
//       const isOpen = item.classList.contains('active');

//       if (isOpen) {
//         // Закрываем текущий
//         item.classList.remove('active');
//         content.style.minHeight = null;
//       } else {
//         // Закрываем все
//         items.forEach(i => {
//           i.classList.remove('active');
//           i.querySelector('.accordion-content').style.minHeight = null;
//         });

//         // Открываем текущий
//         item.classList.add('active');
//         setTimeout(() => {
//           content.style.minHeight = content.scrollHeight + 'px';
//         }, 10);
//       }
//     });

//     // Поддержка ресайза
//     window.addEventListener('resize', () => {
//       if (item.classList.contains('active')) {
//         content.style.minHeight = content.scrollHeight + 'px';
//       }
//     });
//   });
// });




  


 const galaxyTriggers = document.querySelectorAll('.openGalaxyPopup');
    const galaxyModal = document.getElementById('galaxyOverlay');
    const galaxyClose = galaxyModal.querySelector('.closeGalaxyBtn');
  
    // Открытие попапа для всех кнопок
    galaxyTriggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        galaxyModal.style.display = 'flex';
      });
    });
  
    // Закрытие по кнопке
    galaxyClose.addEventListener('click', () => {
      galaxyModal.style.display = 'none';
    });
  
    // Закрытие по клику вне окна
    galaxyModal.addEventListener('click', (e) => {
      if (e.target === galaxyModal) {
        galaxyModal.style.display = 'none';
      }
    });




const galaxyTriggers2 = document.querySelectorAll('.openGalaxyPopup2');
const galaxyModal2 = document.getElementById('galaxyOverlay2');
const galaxyClose2 = galaxyModal2.querySelector('.closeGalaxyBtn2');

// Открытие попапа для всех кнопок
galaxyTriggers2.forEach(trigger => {
  trigger.addEventListener('click', () => {
    galaxyModal2.style.display = 'flex';
  });
});

// Закрытие по кнопке
galaxyClose2.addEventListener('click', () => {
  galaxyModal2.style.display = 'none';
});

// Закрытие по клику вне окна
galaxyModal2.addEventListener('click', (e) => {
  if (e.target === galaxyModal2) {
    galaxyModal2.style.display = 'none';
  }
});



const galaxyTriggers3 = document.querySelectorAll('.openGalaxyPopup3');
const galaxyModal3 = document.getElementById('galaxyOverlay3');
const galaxyClose3 = galaxyModal3.querySelector('.closeGalaxyBtn3');

// Открытие попапа для всех кнопок
galaxyTriggers3.forEach(trigger => {
  trigger.addEventListener('click', () => {
    galaxyModal3.style.display = 'flex';
  });
});

// Закрытие по кнопке
galaxyClose3.addEventListener('click', () => {
  galaxyModal3.style.display = 'none';
});

// Закрытие по клику вне окна
galaxyModal3.addEventListener('click', (e) => {
  if (e.target === galaxyModal3) {
    galaxyModal3.style.display = 'none';
  }
});



// Табы
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
  
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  
        btn.classList.add('active');
        document.getElementById(tab).classList.add('active');
      });
    });



let lastScroll = 0;
const header = document.getElementById("header");
let isFixed = false;

window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;

  if (currentScroll > 300) {
    if (!isFixed) {
      header.classList.add("fixed");
      isFixed = true;
    }

    if (currentScroll < lastScroll) {
      // Скроллим вверх — показываем шапку
      header.classList.add("visible");
    } else {
      // Скроллим вниз — скрываем шапку
      header.classList.remove("visible");
    }
  } else {
    // Вверху страницы — возвращаем обычную шапку
    header.classList.remove("fixed", "visible");
    isFixed = false;
  }

  lastScroll = currentScroll;
});




document.querySelectorAll('.tab-nav__btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.dataset.target;

        document.querySelectorAll('.tab-nav__btn').forEach(b => b.classList.remove('is-active'));
        document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('is-visible'));

        btn.classList.add('is-active');
        document.getElementById(targetId).classList.add('is-visible');
      });
    });





const quantumTriggers = document.querySelectorAll('.triggerPopupBtn');
  const modalStargate = document.getElementById('zoneOverlayQuantum');
  const fusionExitControl = modalStargate.querySelector('.modalCloserX');

  // Открытие попапа при клике на любую кнопку
  quantumTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      modalStargate.style.display = 'flex';
    });
  });

  // Закрытие при клике на крестик
  fusionExitControl.addEventListener('click', () => {
    modalStargate.style.display = 'none';
  });

  // Закрытие при клике вне попапа
  modalStargate.addEventListener('click', (e) => {
    if (e.target === modalStargate) {
      modalStargate.style.display = 'none';
    }
  });

  const swipers = [];

  // Функция для обновления счётчика слайдов
  function updateSlideCounter(swiperInstance, counterElement) {
    if (!counterElement) return;

    const realIndex = swiperInstance.realIndex + 1;
    const realSlides = swiperInstance.slides.filter(slide => !slide.classList.contains('swiper-slide-duplicate'));
    const total = realSlides.length;

    counterElement.textContent = `${realIndex} / ${total}`;
  }

  // Инициализация всех слайдеров
  document.querySelectorAll('.mySwiper').forEach((swiperEl, index) => {
    // Создание или нахождение счётчика
    let counterEl = swiperEl.querySelector('.swiper-slide-counter');
    if (!counterEl) {
      counterEl = document.createElement('div');
      counterEl.className = 'swiper-slide-counter';
      Object.assign(counterEl.style, {
        position: 'absolute',
        top: '10px',
        right: '10px',
        zIndex: '10',
        color: 'white',
        fontSize: '14px'
      });
      swiperEl.appendChild(counterEl);
    }

    // Инициализация Swiper
    const swiper = new Swiper(swiperEl, {
      loop: true,
      slidesPerView: 1,
      navigation: {
        nextEl: swiperEl.querySelector('.swiper-button-next'),
        prevEl: swiperEl.querySelector('.swiper-button-prev'),
      },
      pagination: {
        el: swiperEl.querySelector('.swiper-pagination'),
        clickable: true,
      },
      grabCursor: true,
      on: {
        init: function () {
          updateSlideCounter(this, counterEl);
        },
        slideChange: function () {
          updateSlideCounter(this, counterEl);
        }
      }
    });

    swipers.push(swiper);
  });

  // Синхронизация первого и второго слайдера
  if (swipers.length >= 2) {
    const primarySwiper = swipers[0];
    const syncedSwiper = swipers[1];

    primarySwiper.on('slideChange', () => {
      const realIndex = primarySwiper.realIndex;
      syncedSwiper.slideToLoop(realIndex);
    });
  }













   const quantumTriggers2 = document.querySelectorAll('.triggerPopupBtn2');
  const modalStargate2 = document.getElementById('zoneOverlayQuantum2');
  const fusionExitControl2 = modalStargate2.querySelector('.modalCloserX2');

  // Открытие попапа при клике на любую кнопку
  quantumTriggers2.forEach(trigger => {
    trigger.addEventListener('click', () => {
      modalStargate2.style.display = 'flex';
    });
  });

  // Закрытие при клике на крестик
  fusionExitControl2.addEventListener('click', () => {
    modalStargate2.style.display = 'none';
  });

  // Закрытие при клике вне попапа
  modalStargate2.addEventListener('click', (e) => {
    if (e.target === modalStargate2) {
      modalStargate2.style.display = 'none';
    }
  });

  const swipers2 = [];

  // Функция для обновления счётчика слайдов
  function updateSlideCounter2(swiperInstance, counterElement) {
    if (!counterElement) return;

    const realIndex = swiperInstance.realIndex + 1;
    const realSlides = swiperInstance.slides.filter(slide => !slide.classList.contains('swiper-slide-duplicate'));
    const total = realSlides.length;

    counterElement.textContent = `${realIndex} / ${total}`;
  }

  // Инициализация всех слайдеров с классом .mySwiper2
  document.querySelectorAll('.mySwiper2').forEach((swiperEl2, index) => {
    // Создание или нахождение счётчика
    let counterEl2 = swiperEl2.querySelector('.swiper-slide-counter2');
    if (!counterEl2) {
      counterEl2 = document.createElement('div');
      counterEl2.className = 'swiper-slide-counter2';
      Object.assign(counterEl2.style, {
        position: 'absolute',
        top: '10px',
        right: '10px',
        zIndex: '10',
        color: 'white',
        fontSize: '14px'
      });
      swiperEl2.appendChild(counterEl2);
    }

    // Инициализация Swiper
    const swiper2 = new Swiper(swiperEl2, {
      loop: true,
      slidesPerView: 1,
      navigation: {
        nextEl: swiperEl2.querySelector('.swiper-button-next2'),
        prevEl: swiperEl2.querySelector('.swiper-button-prev2'),
      },
      pagination: {
        el: swiperEl2.querySelector('.swiper-pagination2'),
        clickable: true,
      },
      grabCursor: true,
      on: {
        init: function () {
          updateSlideCounter2(this, counterEl2);
        },
        slideChange: function () {
          updateSlideCounter2(this, counterEl2);
        }
      }
    });

    swipers2.push(swiper2);
  });

  // Синхронизация первого и второго слайдера в этой группе
  if (swipers2.length >= 2) {
    const primarySwiper2 = swipers2[0];
    const syncedSwiper2 = swipers2[1];

    primarySwiper2.on('slideChange', () => {
      const realIndex2 = primarySwiper2.realIndex;
      syncedSwiper2.slideToLoop(realIndex2);
    });
  }




  const quantumTriggers3 = document.querySelectorAll('.triggerPopupBtn3');
  const modalStargate3 = document.getElementById('zoneOverlayQuantum3');
  const fusionExitControl3 = modalStargate3.querySelector('.modalCloserX3');

  // Открытие попапа при клике на любую кнопку
  quantumTriggers3.forEach(trigger => {
    trigger.addEventListener('click', () => {
      modalStargate3.style.display = 'flex';
    });
  });

  // Закрытие при клике на крестик
  fusionExitControl3.addEventListener('click', () => {
    modalStargate3.style.display = 'none';
  });

  // Закрытие при клике вне попапа
  modalStargate3.addEventListener('click', (e) => {
    if (e.target === modalStargate3) {
      modalStargate3.style.display = 'none';
    }
  });

  const swipers3 = [];

  // Функция для обновления счётчика слайдов
  function updateSlideCounter3(swiperInstance, counterElement) {
    if (!counterElement) return;

    const realIndex = swiperInstance.realIndex + 1;
    const realSlides = swiperInstance.slides.filter(slide => !slide.classList.contains('swiper-slide-duplicate'));
    const total = realSlides.length;

    counterElement.textContent = `${realIndex} / ${total}`;
  }

  // Инициализация всех слайдеров с классом .mySwiper3
  document.querySelectorAll('.mySwiper3').forEach((swiperEl3, index) => {
    // Создание или нахождение счётчика
    let counterEl3 = swiperEl3.querySelector('.swiper-slide-counter3');
    if (!counterEl3) {
      counterEl3 = document.createElement('div');
      counterEl3.className = 'swiper-slide-counter3';
      Object.assign(counterEl3.style, {
        position: 'absolute',
        top: '10px',
        right: '10px',
        zIndex: '10',
        color: 'white',
        fontSize: '14px'
      });
      swiperEl3.appendChild(counterEl3);
    }

    // Инициализация Swiper
    const swiper3 = new Swiper(swiperEl3, {
      loop: true,
      slidesPerView: 1,
      navigation: {
        nextEl: swiperEl3.querySelector('.swiper-button-next3'),
        prevEl: swiperEl3.querySelector('.swiper-button-prev3'),
      },
      pagination: {
        el: swiperEl3.querySelector('.swiper-pagination3'),
        clickable: true,
      },
      grabCursor: true,
      on: {
        init: function () {
          updateSlideCounter3(this, counterEl3);
        },
        slideChange: function () {
          updateSlideCounter3(this, counterEl3);
        }
      }
    });

    swipers3.push(swiper3);
  });

  // Синхронизация первого и второго слайдера в этой группе
  if (swipers3.length >= 2) {
    const primarySwiper3 = swipers3[0];
    const syncedSwiper3 = swipers3[1];

    primarySwiper3.on('slideChange', () => {
      const realIndex3 = primarySwiper3.realIndex;
      syncedSwiper3.slideToLoop(realIndex3);
    });
  }











 let mainSwipers = [];
  let popupSwipers = [];
  let isPopupSwiperInitialized = false;

  // Инициализация всех галерей
  document.querySelectorAll('.gallery-container').forEach(container => {
    const thumbsEl = container.querySelector('.gallery-thumbs');
    let thumbs = null;

    if (thumbsEl) {
      thumbs = new Swiper(thumbsEl, {
        spaceBetween: 10,
        freeMode: true,
        watchSlidesProgress: true,
        slidesPerView: 5,
        breakpoints: {
          320: { slidesPerView: 3, spaceBetween: 8 },
          480: { slidesPerView: 4, spaceBetween: 8 },
          768: { slidesPerView: 5, spaceBetween: 10 },
          1024: { slidesPerView: 6, spaceBetween: 12 },
        }
      });
    }

    const mainEl = container.querySelector('.gallery-main');
    const mainSwiper = new Swiper(mainEl, {
      spaceBetween: 10,
      navigation: {
        nextEl: container.querySelector('.swiper-button-next'),
        prevEl: container.querySelector('.swiper-button-prev'),
      },
      thumbs: thumbs ? { swiper: thumbs } : undefined,
      breakpoints: {
        320: { spaceBetween: 5 },
        768: { spaceBetween: 10 },
        1024: { spaceBetween: 15 },
      },
      on: {
        slideChange: function () {
          const currentIndex = this.realIndex;
          // Синхронизируем слайдеры в попапах при смене слайда на основной галерее
          popupSwipers.forEach(popupSwiper => {
            if (popupSwiper) {
              popupSwiper.slideToLoop(currentIndex);
            }
          });
        }
      }
    });

    // Сохраняем слайдеры
    if (container.classList.contains('main-gallery-container')) {
      mainSwipers.push(mainSwiper);
    }
  });

  const quantumTriggers4 = document.querySelectorAll('.triggerPopupBtn4');
  const modalStargate4 = document.getElementById('zoneOverlayQuantum4');
  const fusionExitControl4 = modalStargate4.querySelector('.modalCloserX4');

  quantumTriggers4.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const currentIndex = mainSwipers[0]?.realIndex || 0; // Начинаем с первого слайдера, можно будет обновить для других
      modalStargate4.style.display = 'flex';

      // Проверка, что контейнер с попапом существует
      const container = modalStargate4.querySelector('.popup-gallery-container');
      if (!container) {
        console.error('Popup gallery container not found!');
        return; // Прерываем выполнение, если контейнер не найден
      }

      // Инициализируем все слайдеры внутри попапа
      const popupGalleryMains = container.querySelectorAll('.gallery-main');
      
      if (popupGalleryMains.length === 0) {
        console.error('No gallery main elements found in popup!');
        return; // Прерываем выполнение, если нет слайдеров в попапе
      }

      popupGalleryMains.forEach(popupGalleryMain => {
        const popupSwiper = new Swiper(popupGalleryMain, {
          loop: true,
          slidesPerView: 1,
          navigation: {
            nextEl: container.querySelector('.swiper-button-next'),
            prevEl: container.querySelector('.swiper-button-prev'),
          },
          on: {
            init: function () {
              this.slideToLoop(currentIndex);
            },
            slideChange: function () {
              const realIndex = this.realIndex;
              mainSwipers.forEach(mainSwiper => {
                if (mainSwiper && mainSwiper.realIndex !== realIndex) {
                  mainSwiper.slideToLoop(realIndex);
                }
              });
            }
          }
        });

        // Добавляем попап слайдер в список
        popupSwipers.push(popupSwiper);
      });
    });
  });

  fusionExitControl4.addEventListener('click', () => {
    modalStargate4.style.display = 'none';
  });

  modalStargate4.addEventListener('click', (e) => {
    if (e.target === modalStargate4) {
      modalStargate4.style.display = 'none';
    }
  });
















  let mainSwipers5 = [];
  let popupSwipers5 = [];
  let isPopupSwiperInitialized5 = false;

  // Инициализация всех галерей
  document.querySelectorAll('.gallery-container2').forEach(container => {
    const thumbsEl5 = container.querySelector('.gallery-thumbs2');
    let thumbs5 = null;

    if (thumbsEl5) {
      thumbs5 = new Swiper(thumbsEl5, {
        spaceBetween: 10,
        freeMode: true,
        watchSlidesProgress: true,
        slidesPerView: 5,
        breakpoints: {
          320: { slidesPerView: 3, spaceBetween: 8 },
          480: { slidesPerView: 4, spaceBetween: 8 },
          768: { slidesPerView: 5, spaceBetween: 10 },
          1024: { slidesPerView: 6, spaceBetween: 12 },
        }
      });
    }

    const mainEl5 = container.querySelector('.gallery-main2');
    const mainSwiper5 = new Swiper(mainEl5, {
      spaceBetween: 10,
      navigation: {
        nextEl: container.querySelector('.swiper-button-next2'),
        prevEl: container.querySelector('.swiper-button-prev2'),
      },
      thumbs: thumbs5 ? { swiper: thumbs5 } : undefined,
      breakpoints: {
        320: { spaceBetween: 5 },
        768: { spaceBetween: 10 },
        1024: { spaceBetween: 15 },
      },
      on: {
        slideChange: function () {
          const currentIndex = this.realIndex;
          // Синхронизируем слайдеры в попапах при смене слайда на основной галерее
          popupSwipers5.forEach(popupSwiper5 => {
            if (popupSwiper5) {
              popupSwiper5.slideToLoop(currentIndex);
            }
          });
        }
      }
    });

    // Сохраняем слайдеры
    if (container.classList.contains('main-gallery-container2')) {
      mainSwipers5.push(mainSwiper5);
    }
  });

  const quantumTriggers5 = document.querySelectorAll('.triggerPopupBtn5');
  const modalStargate5 = document.getElementById('zoneOverlayQuantum5');
  const fusionExitControl5 = modalStargate5.querySelector('.modalCloserX5');

  quantumTriggers5.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const currentIndex = mainSwipers5[0]?.realIndex || 0; // Начинаем с первого слайдера, можно будет обновить для других
      modalStargate5.style.display = 'flex';

      // Проверка, что контейнер с попапом существует
      const container = modalStargate5.querySelector('.popup-gallery-container2');
      if (!container) {
        console.error('Popup gallery container not found!');
        return; // Прерываем выполнение, если контейнер не найден
      }

      // Инициализируем все слайдеры внутри попапа
      const popupGalleryMains5 = container.querySelectorAll('.gallery-main2');
      
      if (popupGalleryMains5.length === 0) {
        console.error('No gallery main elements found in popup!');
        return; // Прерываем выполнение, если нет слайдеров в попапе
      }

      popupGalleryMains5.forEach(popupGalleryMain5 => {
        const popupSwiper5 = new Swiper(popupGalleryMain5, {
          loop: true,
          slidesPerView: 1,
          navigation: {
            nextEl: container.querySelector('.swiper-button-next2'),
            prevEl: container.querySelector('.swiper-button-prev2'),
          },
          on: {
            init: function () {
              this.slideToLoop(currentIndex);
            },
            slideChange: function () {
              const realIndex = this.realIndex;
              mainSwipers5.forEach(mainSwiper5 => {
                if (mainSwiper5 && mainSwiper5.realIndex !== realIndex) {
                  mainSwiper5.slideToLoop(realIndex);
                }
              });
            }
          }
        });

        // Добавляем попап слайдер в список
        popupSwipers5.push(popupSwiper5);
      });
    });
  });

  fusionExitControl5.addEventListener('click', () => {
    modalStargate5.style.display = 'none';
  });

  modalStargate5.addEventListener('click', (e) => {
    if (e.target === modalStargate5) {
      modalStargate5.style.display = 'none';
    }
  });












function closeAllSelects() {
  document.querySelectorAll('.select-box__list').forEach(list => {
    list.classList.remove('select-box__list--show');
  });
}

document.querySelectorAll('.select-box').forEach(selectBox => {
  const button = selectBox.querySelector('.select-box__button');
  const menu = selectBox.querySelector('.select-box__list');
  const options = selectBox.querySelectorAll('.select-box__option');

  // Открытие / Закрытие при клике на кнопку
  button.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = menu.classList.contains('select-box__list--show');
    closeAllSelects();
    if (!isOpen) {
      menu.classList.add('select-box__list--show');
    }
  });

  // Закрытие при выборе опции
  options.forEach(option => {
    option.addEventListener('click', () => {
      menu.classList.remove('select-box__list--show');
    });
  });
});

// Закрытие при клике вне любого селекта
document.addEventListener('click', (e) => {
  if (!e.target.closest('.select-box')) {
    closeAllSelects();
  }
});




















  document.addEventListener('DOMContentLoaded', () => {
  const popups = [
    { element: document.getElementById('scroll-popup'), threshold: 500 },
    { element: document.getElementById('popup2'), threshold: 1000 },
    { element: document.getElementById('popup3'), threshold: 1500 }
  ];

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    popups.forEach(popup => {
      if (!popup.element) return; // пропускаем, если элемент не найден

      if (scrollY > popup.threshold) {
        popup.element.classList.add('visible');
      } else {
        popup.element.classList.remove('visible');
      }
    });
  });

   let lastScrollTop = 0;
  const scrollBtns = document.querySelectorAll(".scrollTopBtn");

  window.addEventListener("scroll", function () {
    const currentScroll = window.scrollY || document.documentElement.scrollTop;

    scrollBtns.forEach(btn => {
      if (currentScroll > 150 && currentScroll < lastScrollTop) {
        btn.classList.add("show");
        btn.classList.remove("hide");
      } else {
        btn.classList.remove("show");
        btn.classList.add("hide");
      }
    });

    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
  });

  scrollBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
});


// document.querySelectorAll('.language-selector').forEach(selector => {
//   const button = selector.querySelector('.language-button');
//   const dropdown = selector.querySelector('.dropdown');
//   const arrow = selector.querySelector('.arrow');

//   // Открытие/закрытие dropdown
//   button.addEventListener('click', (e) => {
//     e.stopPropagation(); // не передаём к window
//     dropdown.classList.toggle('show');
//     arrow.classList.toggle('rotated');
//   });

//   // Выбор языка
//   dropdown.querySelectorAll('.dropdown-item').forEach(item => {
//     item.addEventListener('click', () => {
//       const code = item.getAttribute('data-code');
//       const countryCode = item.getAttribute('data-country');

//       const flagImg = button.querySelector('img');
//       const langText = button.querySelector('span:nth-child(2)');

//       // Пример смены флага и текста
//       // flagImg.src = `https://flagcdn.com/w40/${countryCode}.png`;
//       // langText.textContent = code;

//       dropdown.classList.remove('show');
//       arrow.classList.remove('rotated');
//     });
//   });
// });

// // Закрытие всех dropdown'ов по клику вне
// window.addEventListener('click', (e) => {
//   document.querySelectorAll('.language-selector').forEach(selector => {
//     if (!e.target.closest('.language-selector')) {
//       selector.querySelector('.dropdown')?.classList.remove('show');
//       selector.querySelector('.arrow')?.classList.remove('rotated');
//     }
//   });
// });


document.addEventListener("DOMContentLoaded", () => {
  const stickyButtons = document.getElementById("stickyButtons");

  if (!stickyButtons) return;

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    if (scrollY > 800) {
      stickyButtons.classList.add("sticky-actions--visible");
    } else {
      stickyButtons.classList.remove("sticky-actions--visible");
    }
  });
});


document.addEventListener("DOMContentLoaded", () => {
    // === Языковое меню ===
    const langSelect = document.querySelector(".lang__select");
    if (langSelect) {
        langSelect.addEventListener("click", () => langSelect.classList.toggle("active"));
        document.addEventListener("click", (e) => {
            if (!langSelect.contains(e.target)) {
                langSelect.classList.remove("active");
            }
        });
    }

    // === Аккордеоны ===
    const accordionItems = document.querySelectorAll(".accordion-item");
    accordionItems.forEach((item) => {
        const header = item.querySelector(".accordion-header");
        header?.addEventListener("click", () => {
            accordionItems.forEach((i) => i !== item && i.classList.remove("active"));
            item.classList.toggle("active");
        });
    });

    // === Обработка скрытых полей в формах ===
    // const forms = document.querySelectorAll('.application__form');

    // forms.forEach(form => {
    //     let initialized = false;

    //     const setValue = (name, value) => {
    //         const field = form.querySelector(`input[name="${name}"]`);
    //         if (field) field.value = value;
    //     };

    //     const updatePhoneLink = () => {
    //         const phoneRaw = form.querySelector('input[name="your-phone"]')?.value || '';
    //         const phoneSanitized = phoneRaw.replace(/\D/g, '');
    //         if (phoneSanitized.length > 6) {
    //             setValue('whatsapp', 'https://api.whatsapp.com/send?phone=' + phoneSanitized);
    //         }
    //     };

    //     form.addEventListener('focusin', async () => {
    //         if (initialized) return;
    //         initialized = true;

    //         setValue('language_page', document.documentElement.lang || '');
    //         setValue('language_browser', navigator.language || '');
    //         setValue('date', new Date().toISOString().slice(0, 19).replace('T', ' '));
    //         setValue('url', window.location.href);

    //         updatePhoneLink(); // первичная генерация

    //         try {
    //             const geo = await fetch('https://ipwho.is?lang=en').then(res => res.json());
    //             if (geo && geo.success) {
    //                 setValue('location_ip', `${geo.country} ${geo.city}`);
    //             }
    //         } catch (err) {
    //             console.warn('IP гео не получен', err);
    //         }
    //     });

    //     // автообновление ссылки при вводе номера
    //     const phoneInput = form.querySelector('input[name="your-phone"]');
    //     if (phoneInput) {
    //         phoneInput.addEventListener('input', updatePhoneLink);
    //     }
    // });
});

// === Перенаправление после отправки формы CF7 ===
// document.addEventListener("wpcf7mailsent", () => {
//     const lang = document.documentElement.lang.toLowerCase();
//     window.location.href = lang.startsWith("ru") ? "/ru/spasibo/" : "/thanks/";
// });

// document.addEventListener('wpcf7mailsent', function (e) {
//     const form = e.target;
//     const wrapper = form.closest('[data-pdf]');
//     const pdfUrl = wrapper?.dataset.pdf;

//     // Скачивание PDF
//     if (pdfUrl) {
//         const a = document.createElement('a');
//         a.href = pdfUrl;
//         a.download = '';
//         document.body.appendChild(a);
//         a.click();
//         document.body.removeChild(a);
//     }

//     // Переход на страницу "Спасибо"
//     const lang = document.documentElement.lang.toLowerCase();
//     window.location.href = lang.startsWith('ru') ? '/ru/spasibo/' : '/thanks/';
// });

 function toggleDropdown() {
    document.getElementById("dropdown").classList.toggle("show");
    document.getElementById("arrow").classList.toggle("rotated");
}

window.addEventListener('click', function(e) {
    if (!e.target.closest('.language-selector')) {
        document.getElementById("dropdown").classList.remove("show");
        document.getElementById("arrow").classList.remove("rotated");
    }
});


function checkCookieConsent() {
        return localStorage.getItem('cookieConsent') === 'accepted';
    }

    // Устанавливаем согласие на 30 дней
    function setCookieConsent() {
        const date = new Date();
        date.setTime(date.getTime() + (30 * 24 * 60 * 60 * 1000));
        localStorage.setItem('cookieConsent', 'accepted');
        localStorage.setItem('cookieConsentExpiry', date.getTime());
    }

    // Показываем плашку через 5 секунд, если нет согласия
    function showCookieBanner() {
        if (!checkCookieConsent()) {
            setTimeout(function() {
                document.getElementById('cookie').style.display = 'block';
            }, 5000);
        }
    }

    // Скрываем плашку
    function hideCookieBanner() {
        document.getElementById('cookie').style.display = 'none';
    }

    // Проверяем срок действия согласия
    const expiry = localStorage.getItem('cookieConsentExpiry');
    if (expiry && new Date().getTime() > parseInt(expiry)) {
        localStorage.removeItem('cookieConsent');
        localStorage.removeItem('cookieConsentExpiry');
    }

    // Инициализация
    showCookieBanner();

    // Обработчик кнопки
    const acceptButton = document.querySelector('#cookie .brown_btn');
    if (acceptButton) {
        acceptButton.addEventListener('click', function() {
            setCookieConsent();
            hideCookieBanner();
        });
    }

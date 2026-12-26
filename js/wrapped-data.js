/* =====================================================================
 * Данные, правила показа, особые случаи, все 10 гусей и демо-профили
 * для Club Wrapped 2026 (обновлено по макетам Figma, node 4:2).
 * ===================================================================== */
(function () {
  'use strict';

  const CLUB_TOTALS = {
    year: 2026,
    totalRatings: 1840000,
    totalComments: 412000,
    totalReviews: 12480,
    totalClubcoins: 84500000,
    readingModePct: 4.2,
  };

  function fmt(n) {
    return Number(n || 0).toLocaleString('ru-RU');
  }

  function pct(part, total) {
    if (!total || !part) return '0';
    const val = (part / total) * 100;
    if (val < 0.01) return '<0,01';
    if (val < 1) return val.toFixed(2).replace('.', ',');
    return val.toFixed(1).replace('.', ',');
  }

  function plural(n, one, few, many) {
    const abs = Math.abs(Math.trunc(n)) % 100;
    const n1 = abs % 10;
    if (abs > 10 && abs < 20) return many;
    if (n1 > 1 && n1 < 5) return few;
    if (n1 === 1) return one;
    return many;
  }

  function makeArt(src, w, h, left, top) {
    return {
      src: `assets/cards/${src}`,
      style: `width:${w};height:${h};left:${left};top:${top};`,
    };
  }

  // Картинки гусей для превью на баннере
  function makeGooseSvg(variant) {
    const map = {
      cover: 'goose-cover.png',
      mining: 'goose-mining.png',
      flame: 'goose-flame.png',
      support: 'goose-support.png',
      unbox: 'goose-unbox.png',
      manual: 'goose-manual.png',
      minus: 'goose-minus.png',
      bookmark: 'goose-bookmark.png',
      tribune: 'goose-tribune.png',
      unknown: 'goose-unknown.png',
    };
    const file = map[variant] || map.cover;
    return `<img src="assets/cards/${file}" alt="Гусь" style="width:100%;height:100%;object-fit:contain;mix-blend-mode:lighten;" />`;
  }

  function getCard14Meta(coins) {
    if (coins >= 100000) {
      return {
        subtitle: 'Так и становятся миллионерами',
        theme: 'legendary',
        rarity: 'legendary',
        art: makeArt('card-14-100k.png', '123.61%', '117.49%', '-11.81%', '-8.75%'),
      };
    }
    if (coins >= 10000) {
      return {
        subtitle: 'Пять цифр. Есть чем гордиться',
        theme: 'legendary',
        rarity: 'epic',
        art: makeArt('card-14-10k.png', '124.48%', '118.27%', '-12.24%', '-9.14%'),
      };
    }
    if (coins >= 2000) {
      return {
        subtitle: 'Первые тысячи уже ваши. Дальше — больше',
        theme: 'emerald',
        rarity: 'common',
        art: makeArt('card-14-2k.png', '124.48%', '118.27%', '-12.24%', '-9.14%'),
      };
    }
    if (coins >= 1) {
      return {
        subtitle: 'Это немного, но это честная работа',
        theme: 'emerald',
        rarity: 'common',
        art: makeArt('card-14-1.png', '124.48%', '118.27%', '-12.24%', '-9.14%'),
      };
    }
    return {
      subtitle: 'Начните с обзора покупки — миллионеры тоже начинали с нуля',
      theme: 'slate',
      rarity: 'locked',
      art: makeArt('card-14-0.png', '120.27%', '119.87%', '-10.14%', '-9.93%'),
    };
  }

  // Карточка 16: условия проверяем сверху вниз, первое совпадение определяет гуся
  function resolveGoose(u) {
    if (u.top3Review) {
      return {
        variant: 'cover',
        name: 'Гусь с обложки',
        theme: 'legendary',
        rarity: 'legendary',
        text: 'Ваш обзор в тройке лучших. Признайтесь, вы товар рекламировали или он вас?',
        badge: 'ТОП-3 ОБЗОРОВ ГОДА',
        art: makeArt('goose-cover.png', '115.68%', '102.66%', '-7.82%', '-4.44%'),
      };
    }
    if ((u.clubcoins || 0) >= 10000) {
      return {
        variant: 'mining',
        name: 'Гусь на майнинге',
        theme: 'emerald',
        rarity: 'epic',
        text: `${fmt(u.clubcoins)} Клубкоинов за год. Майнили на клавиатуре.`,
        stats: [{ val: fmt(u.clubcoins), lbl: 'Клубкоинов' }],
        art: makeArt('goose-mining.png', '125.48%', '116.49%', '-22.36%', '-0.07%'),
      };
    }
    if (u.longestThread && u.longestThread.replies >= 21) {
      return {
        variant: 'flame',
        name: 'Гусь-огнемёт',
        theme: 'crimson',
        rarity: 'epic',
        text: `Один ваш комментарий. ${u.longestThread.replies} ${plural(u.longestThread.replies, 'ответ', 'ответа', 'ответов')}. Спички мы у вас на всякий случай заберём.`,
        stats: [{ val: fmt(u.longestThread.replies), lbl: plural(u.longestThread.replies, 'ответ в ветке', 'ответа в ветке', 'ответов в ветке') }],
        art: makeArt('goose-flame.png', '115.58%', '113.02%', '-7.51%', '-6.51%'),
      };
    }
    if ((u.bestSolutions || 0) >= 1) {
      return {
        variant: 'support',
        name: 'Гусь из техподдержки',
        titleSize: 'md',
        theme: 'cyan',
        rarity: 'rare',
        text: 'Вы уже помогли. Но на всякий случай: вы пробовали выключить и включить?',
        badge: 'ЛУЧШЕЕ РЕШЕНИЕ',
        art: makeArt('goose-support.png', '130.88%', '124.04%', '-15.44%', '-12.02%'),
      };
    }
    if ((u.reviewsCount || 0) >= 1) {
      return {
        variant: 'unbox',
        name: 'Гусь на распаковке',
        theme: 'amber',
        rarity: 'rare',
        text: 'Купили себе. Распаковали для всего Клуба',
        badge: '≥ 1 ОБЗОРА',
        art: makeArt('goose-unbox.png', '121.09%', '112.3%', '-10.54%', '-6.15%'),
      };
    }
    if (u.repliedNeurogoose) {
      return {
        variant: 'manual',
        name: 'Гусь на ручном управлении',
        titleSize: 'sm',
        theme: 'violet',
        rarity: 'rare',
        text: 'Нейрогусь ответил. Вы решили уточнить. Вот и выяснилось, что у нас два гуся.',
        badge: 'ОТВЕТ НЕЙРОГУСЮ',
        art: makeArt('goose-manual.png', '125.35%', '117.49%', '-12.68%', '-8.75%'),
      };
    }
    if ((u.dislikesGiven || 0) >= 2 && (u.dislikesGiven || 0) > (u.likesGiven || 0)) {
      return {
        variant: 'minus',
        name: 'Гусь с минусом',
        theme: 'crimson',
        rarity: 'rare',
        text: `${fmt(u.dislikesGiven)} ${plural(u.dislikesGiven, 'дизлайк', 'дизлайка', 'дизлайков')}. Жаль, что дважды нажать нельзя`,
        stats: [{ val: fmt(u.dislikesGiven), lbl: plural(u.dislikesGiven, 'дизлайк поставили', 'дизлайка поставили', 'дизлайков поставили') }],
        art: makeArt('goose-minus.png', '130.88%', '121.5%', '-15.44%', '-13.7%'),
      };
    }
    if (u.usedReadingMode) {
      return {
        variant: 'bookmark',
        name: 'Гусь с закладкой',
        theme: 'emerald',
        rarity: 'common',
        text: 'Тишина. Идёт чтение. Виджеты, просьба подождать снаружи.',
        badge: 'РЕЖИМ ЧТЕНИЯ',
        art: makeArt('goose-bookmark.png', '134.85%', '119.46%', '-17.42%', '-9.73%'),
      };
    }
    const hasBasicActivity =
      (u.commentsCount || 0) > 0 ||
      u.newEditorPublished ||
      (u.likesGiven || 0) > 0 ||
      (u.dislikesGiven || 0) > 0 ||
      (u.reactionsCount || 0) > 0;
    if (hasBasicActivity) {
      if ((u.commentsCount || 0) > 0) {
        return {
          variant: 'tribune',
          name: 'Гусь с трибуны',
          theme: 'violet',
          rarity: 'common',
          text: `Вы оставили ${fmt(u.commentsCount)} ${plural(u.commentsCount, 'комментарий', 'комментария', 'комментариев')}. А сколько ещё начиналось с «Ну, во-первых…»?`,
          stats: [{ val: fmt(u.commentsCount), lbl: plural(u.commentsCount, 'комментарий', 'комментария', 'комментариев') }],
          art: makeArt('goose-tribune.png', '132.84%', '129.45%', '-16.42%', '-14.73%'),
        };
      }
      if ((u.reactionsCount || 0) > 0) {
        return {
          variant: 'tribune',
          name: 'Гусь с трибуны',
          theme: 'violet',
          rarity: 'common',
          text: `Ваш любимый аргумент — ${u.topReactionEmoji || '🔥'}. А теперь попробуйте возразить`,
          art: makeArt('goose-tribune.png', '143.26%', '116.17%', '-21.63%', '-8.09%'),
        };
      }
      return {
        variant: 'tribune',
        name: 'Гусь с трибуны',
        theme: 'violet',
        rarity: 'common',
        text: 'Оценки поставлены, след в Клубе оставлен. В следующем году ждём ещё громче!',
        art: makeArt('goose-tribune.png', '143.26%', '116.17%', '-21.63%', '-8.09%'),
      };
    }
    return {
      variant: 'unknown',
      name: 'Неопознанный гусь',
      theme: 'slate',
      rarity: 'locked',
      text: 'Вы спите, иногда читаете и экономите заряд на следующий год',
      art: makeArt('goose-unknown.png', '148.89%', '131.37%', '-24.44%', '-15.69%'),
    };
  }

  // Сборка колоды карточек строго по условиям из таблицы и макетам Figma
  function buildDeck(persona) {
    const cards = [];
    const t = CLUB_TOTALS;

    // 1. Без лишних слов
    if ((persona.reactionsCount || 0) >= 1) {
      cards.push({
        id: 'card-1',
        num: 1,
        eyebrow: 'Реакции',
        title: 'Без лишних слов',
        subtitle: `Вы в топ-${persona.reactionsTopPct}% по числу реакций`,
        theme: 'coral',
        rarity: persona.reactionsTopPct <= 5 ? 'epic' : 'rare',
        bottomSpacing: 'spacious',
        art: makeArt('card-01.png', '124.16%', '137.69%', '-12.08%', '-18.85%'),
        stats: [
          { val: fmt(persona.reactionsCount), lbl: 'вы поставили реакций' },
          {
            emoji: persona.topReactionEmoji || '🔥',
            emojiImg: (!persona.topReactionEmoji || persona.topReactionEmoji === '😮' || persona.topReactionEmoji === '🔥')
              ? 'assets/cards/emoji-amaze.png'
              : null,
            lbl: 'ваша любимая реакция',
          },
        ],
        exportLines: [
          `Вы в топ-${persona.reactionsTopPct}% по числу реакций`,
          `Поставлено реакций: ${fmt(persona.reactionsCount)}`,
          `Любимая реакция: ${persona.topReactionEmoji || '🔥'}`,
        ],
      });
    }

    // 2. Счёт на табло
    const givenTotal = (persona.likesGiven || 0) + (persona.dislikesGiven || 0);
    const received = persona.ratingsReceived || 0;
    if (givenTotal > 0 || received > 0) {
      const share = pct(givenTotal, t.totalRatings);
      let subtitle = '';
      let stats = [];
      let exportLines = [];
      if (givenTotal === 0 && received > 0) {
        subtitle = 'Вы в этом году воздержались. В следующем можно понажимать кнопки!';
        stats = [{ val: fmt(received), lbl: plural(received, 'оценку получили', 'оценки получили', 'оценок получили') }];
        exportLines = [subtitle, `${fmt(received)} оценок получили`];
      } else if (givenTotal > 0 && received === 0) {
        subtitle = `${share}% всех оценок Клуба — ваших рук дело`;
        stats = [
          { val: fmt(persona.likesGiven || 0), lbl: 'лайков поставили' },
          { val: fmt(persona.dislikesGiven || 0), lbl: 'дизлайков поставили' },
        ];
        exportLines = [subtitle, `${fmt(persona.likesGiven)} лайков · ${fmt(persona.dislikesGiven)} дизлайков`];
      } else {
        subtitle = `${share}% всех оценок Клуба — ваших рук дело`;
        stats = [
          { val: fmt(persona.likesGiven || 0), lbl: 'лайков' },
          { val: fmt(persona.dislikesGiven || 0), lbl: 'дизлайков' },
          { val: fmt(received), lbl: 'получили' },
        ];
        exportLines = [subtitle, `${fmt(persona.likesGiven)} лайков · ${fmt(persona.dislikesGiven)} дизлайков · ${fmt(received)} получили`];
      }
      cards.push({
        id: 'card-2',
        num: 2,
        eyebrow: 'Оценки',
        title: 'Счёт на табло',
        subtitle,
        theme: 'cyan',
        rarity: givenTotal > 500 ? 'epic' : 'common',
        bottomSpacing: 'spacious',
        art: makeArt('card-02.png', '127.14%', '115.96%', '-13.57%', '-7.98%'),
        stats,
        exportLines,
      });
    }

    // 3. Личные счёты (+ особый случай «Всё сложно»)
    const ant = persona.antagonist && persona.antagonist.count >= 2 ? persona.antagonist : null;
    const fan = persona.fan && persona.fan.count >= 2 ? persona.fan : null;
    if (ant || fan) {
      const samePerson = ant && fan && ant.nick === fan.nick;
      if (samePerson) {
        cards.push({
          id: 'card-3-special',
          num: 3,
          eyebrow: 'Особый случай',
          title: 'Всё сложно',
          subtitle: 'Настоящая клубная драма в одном лице.',
          theme: 'crimson',
          rarity: 'epic',
          bottomSpacing: 'spacious',
          isSpecial: true,
          art: makeArt('card-03-special.png', '142.4%', '133.33%', '-21.2%', '-16.67%'),
          roles: [{
            tag: 'Антагонист и фанат',
            nick: ant.nick,
            initials: ant.initials,
            color: ant.color,
            desc: `Лайков от него: ${fan.count} | Ваших дизлайков: ${ant.count}`,
          }],
          exportLines: [
            `Всё сложно · ${ant.nick}`,
            `Лайков от него: ${fan.count} | Ваших дизлайков: ${ant.count}`,
          ],
        });
      } else {
        const roles = [];
        if (ant) {
          roles.push({
            tag: 'Ваш антагонист',
            nick: ant.nick,
            initials: ant.initials,
            color: ant.color,
            desc: (!fan)
              ? `Вы поставили ему больше дизлайков — ${ant.count}, чем кому-либо ещё`
              : `Больше всего ваших дизлайков — ${ant.count}`,
          });
        }
        if (fan) {
          roles.push({
            tag: 'Ваш фанат',
            nick: fan.nick,
            initials: fan.initials,
            color: fan.color,
            desc: (!ant)
              ? `Никто не лайкал ваши статьи и комментарии чаще — ${fan.count}`
              : `Чаще всех лайкал вас — ${fan.count}`,
          });
        }
        const art = roles.length === 2
          ? makeArt('card-03.png', '116.29%', '145.26%', '-8.15%', '-22.63%')
          : ant
            ? makeArt('card-03.png', '130.88%', '125.8%', '-15.44%', '-12.9%')
            : makeArt('card-03.png', '130.88%', '135.06%', '-15.44%', '-13.85%');
        cards.push({
          id: 'card-3',
          num: 3,
          eyebrow: 'Отношения',
          title: 'Личные счёты',
          subtitle: roles.length === 2
            ? 'Два человека, которые сделали ваш год ярче'
            : 'Один человек всё-таки выделился в этом году',
          theme: 'violet',
          rarity: 'rare',
          bottomSpacing: roles.length === 2 ? 'default' : 'spacious',
          art,
          roles,
          exportLines: roles.map((r) => `${r.tag}: ${r.nick}`),
        });
      }
    }

    // 4. Есть что добавить
    if ((persona.commentsCount || 0) >= 1) {
      const share = pct(persona.commentsCount, t.totalComments);
      cards.push({
        id: 'card-4',
        num: 4,
        eyebrow: 'Комментарии',
        title: 'Есть что добавить',
        subtitle: 'И это вы ещё не всё сказали',
        theme: 'violet',
        rarity: persona.commentsCount > 200 ? 'epic' : 'common',
        bottomSpacing: 'spacious',
        art: makeArt('card-04.png', '136.29%', '143.22%', '-18.15%', '-21.61%'),
        stats: [
          { val: fmt(persona.commentsCount), lbl: plural(persona.commentsCount, 'комментарий', 'комментария', 'комментариев') },
          { val: `${share}%`, lbl: 'всех в Клубе' },
        ],
        exportLines: [
          `Оставлено комментариев: ${fmt(persona.commentsCount)}`,
          `${share}% всех комментариев в Клубе`,
        ],
      });
    }

    // 5 и 6 (или особый случай «Мнения разделились»)
    const bestLiked = persona.bestLikedComment && persona.bestLikedComment.likes >= 1 ? persona.bestLikedComment : null;
    const mostDisliked = persona.mostDislikedComment && persona.mostDislikedComment.dislikes >= 1 ? persona.mostDislikedComment : null;
    if (bestLiked && mostDisliked && bestLiked.id === mostDisliked.id) {
      cards.push({
        id: 'card-5-6-special',
        num: '5+6',
        eyebrow: 'Особый случай',
        title: 'Мнения разделились',
        subtitle: 'Один комментарий победил в обеих номинациях',
        theme: 'crimson',
        rarity: 'epic',
        bottomSpacing: 'tight',
        isSpecial: true,
        art: makeArt('card-05-06-special.png', '101.49%', '133.33%', '-0.75%', '-16.67%'),
        quote: bestLiked.text,
        stats: [
          { val: fmt(bestLiked.likes), lbl: plural(bestLiked.likes, 'лайк', 'лайка', 'лайков') },
          { val: fmt(mostDisliked.dislikes), lbl: plural(mostDisliked.dislikes, 'дизлайк', 'дизлайка', 'дизлайков') },
        ],
        exportLines: [
          `«${bestLiked.text}»`,
          `${fmt(bestLiked.likes)} лайков и ${fmt(mostDisliked.dislikes)} дизлайков`,
        ],
      });
    } else {
      if (bestLiked) {
        cards.push({
          id: 'card-5',
          num: 5,
          eyebrow: 'Хит года',
          title: 'Зал аплодирует',
          subtitle: 'Читатели нажали «нравится» не задумываясь',
          theme: 'emerald',
          rarity: bestLiked.likes >= 50 ? 'epic' : 'rare',
          bottomSpacing: 'default',
          art: makeArt('card-05.png', '107.04%', '131.96%', '-3.52%', '-15.98%'),
          quote: bestLiked.text,
          stats: [{
            val: fmt(bestLiked.likes),
            lbl: `${plural(bestLiked.likes, 'лайк', 'лайка', 'лайков')} на лучший комментарий`,
          }],
          exportLines: [`«${bestLiked.text}»`, `Получил ${fmt(bestLiked.likes)} лайков.`],
        });
      }
      if (mostDisliked) {
        const dLbl = mostDisliked.dislikes === 1
          ? 'дизлайк — кто-то всё-таки возразил'
          : plural(mostDisliked.dislikes, 'дизлайк', 'дизлайка', 'дизлайков');
        cards.push({
          id: 'card-6',
          num: 6,
          eyebrow: 'Спорный момент',
          title: 'Не все оценили',
          subtitle: 'Зато не прошли незамеченным',
          theme: 'crimson',
          rarity: 'common',
          bottomSpacing: 'default',
          art: makeArt('card-06.png', '115.41%', '134.06%', '-7.71%', '-17.03%'),
          quote: mostDisliked.text,
          stats: [{ val: fmt(mostDisliked.dislikes), lbl: dLbl }],
          exportLines: [`«${mostDisliked.text}»`, `${fmt(mostDisliked.dislikes)} ${dLbl}`],
        });
      }
    }

    // 7. Слово за слово (> 20 ответов)
    if (persona.longestThread && persona.longestThread.replies > 20) {
      cards.push({
        id: 'card-7',
        num: 7,
        eyebrow: 'Ветка года',
        title: 'Слово за слово',
        subtitle: 'И ведь кто-то всё это прочитал',
        theme: 'amber',
        rarity: 'epic',
        bottomSpacing: 'default',
        art: makeArt('card-07.png', '101.76%', '125.11%', '-0.88%', '-12.55%'),
        quote: persona.longestThread.text,
        stats: [{
          val: fmt(persona.longestThread.replies),
          lbl: `${plural(persona.longestThread.replies, 'комментарий', 'комментария', 'комментариев')} в дискуссии`,
        }],
        exportLines: [
          `«${persona.longestThread.text}»`,
          `Дискуссия на ${fmt(persona.longestThread.replies)} комментариев.`,
        ],
      });
    }

    // 8. Не отвлекать
    if (persona.usedReadingMode) {
      const pctStr = `${String(t.readingModePct).replace('.', ',')}%`;
      cards.push({
        id: 'card-8',
        num: 8,
        eyebrow: 'Режим чтения',
        title: 'Не отвлекать',
        subtitle: 'Режим «Для чтения» — вы среди ценителей тишины',
        theme: 'cyan',
        rarity: 'rare',
        bottomSpacing: 'spacious',
        art: makeArt('card-08.png', '124.48%', '118.27%', '-12.24%', '-9.14%'),
        stats: [{ val: pctStr, lbl: 'читателей Клуба выбирают его' }],
        exportLines: [
          'Режим «Для чтения» — вы среди ценителей тишины',
          `${pctStr} читателей Клуба выбирают его`,
        ],
      });
    }

    // 9. Человек против машины
    if (persona.repliedNeurogoose) {
      cards.push({
        id: 'card-9',
        num: 9,
        eyebrow: 'Диалог с ИИ',
        title: 'Человек против машины',
        titleSize: 'md',
        subtitle: 'Гусь тоже не знает, кто победил',
        theme: 'violet',
        rarity: 'rare',
        bottomSpacing: 'default',
        art: makeArt('card-09.png', '122.73%', '124.91%', '-11.36%', '-12.46%'),
        bodyTileLines: [
          'Нейрогусь ответил.',
          'Вы ответили Нейрогусю.',
          'Кто победил? Мы не знаем.',
        ],
        exportLines: ['Нейрогусь ответил. Вы ответили Нейрогусю.', 'Кто победил? Мы не знаем.'],
      });
    }

    // 10. Вот и решение
    if ((persona.bestSolutions || 0) >= 1) {
      cards.push({
        id: 'card-10',
        num: 10,
        eyebrow: 'Помощь Клубу',
        title: 'Вот и решение',
        subtitle: 'А могли бы ещё три часа читать форумы',
        theme: 'emerald',
        rarity: persona.bestSolutions >= 5 ? 'epic' : 'rare',
        bottomSpacing: 'spacious',
        art: makeArt('card-10.png', '134.85%', '127.6%', '-17.42%', '-13.8%'),
        stats: [{
          val: fmt(persona.bestSolutions),
          lbl: plural(persona.bestSolutions, 'ответ выбран лучшим решением', 'ответа выбраны лучшими решениями', 'ответов выбраны лучшими решениями'),
        }],
        exportLines: [
          `${fmt(persona.bestSolutions)} ответов выбраны лучшими решениями`,
          'А могли бы ещё три часа читать форумы',
        ],
      });
    }

    // 11. И это всё ты
    if ((persona.reviewsCount || 0) >= 1) {
      cards.push({
        id: 'card-11',
        num: 11,
        eyebrow: 'Обзоры',
        title: 'И это всё вы',
        subtitle: `Вы в топ-${persona.reviewsTopPct}% авторов по числу обзоров.`,
        theme: 'amber',
        rarity: persona.reviewsCount >= 5 ? 'epic' : 'rare',
        bottomSpacing: 'spacious',
        art: makeArt('card-11.png', '135.88%', '129.45%', '-17.94%', '-14.73%'),
        stats: [
          { val: fmt(persona.reviewsCount), lbl: plural(persona.reviewsCount, 'ваш обзор', 'ваших обзора', 'ваших обзоров') },
          { val: fmt(t.totalReviews), lbl: 'всего в Клубе' },
        ],
        exportLines: [
          `${fmt(persona.reviewsCount)} ваших обзоров из ${fmt(t.totalReviews)} в Клубе`,
          `Вы в топ-${persona.reviewsTopPct}% авторов по числу обзоров`,
        ],
      });
    }

    // 12. По блокам (+ особый случай первые 10%)
    if (persona.newEditorPublished) {
      if (persona.earlyEditor) {
        cards.push({
          id: 'card-12',
          num: 12,
          eyebrow: 'Первопроходец',
          title: 'По блокам',
          subtitle: 'Кто-то ждал, пока мы всё отладим. Вы уже писали в новом редакторе',
          theme: 'cyan',
          rarity: 'legendary',
          bottomSpacing: 'spacious',
          isSpecial: true,
          art: makeArt('card-12.png', '124.48%', '124.04%', '-12.24%', '-12.02%'),
          stats: [{ val: 'Топ 10%', lbl: 'первых авторов редактора' }],
          exportLines: ['По блокам', 'Топ 10% первых авторов нового редактора'],
        });
      } else {
        cards.push({
          id: 'card-12',
          num: 12,
          eyebrow: 'Новый редактор',
          title: 'По блокам',
          subtitle: 'Блочная сборка — дело техники',
          theme: 'cyan',
          rarity: 'rare',
          bottomSpacing: 'default',
          art: makeArt('card-12.png', '120.27%', '107.55%', '-10.14%', '-3.78%'),
          bodyTileLines: [
            'Вы попробовали новый редактор Клуба.',
            'Теперь и статьи можно собирать, как ПК. По частям.',
          ],
          exportLines: ['Вы попробовали новый редактор Клуба.', 'Теперь и статьи можно собирать, как ПК. По частям.'],
        });
      }
    }

    // 13. Общий счёт
    if (t.totalClubcoins > 0 && persona.clubcoins !== undefined) {
      const share = pct(persona.clubcoins || 0, t.totalClubcoins);
      const mlnLabel = `${fmt(Math.round(t.totalClubcoins / 1000000))} млн`;
      const hasCoins = (persona.clubcoins || 0) > 0;
      cards.push({
        id: 'card-13',
        num: 13,
        eyebrow: 'Экономика Клуба',
        title: 'Общий счёт',
        subtitle: hasCoins
          ? 'Каждая монета честно намайнена'
          : 'В следующем году часть этой суммы может быть вашей',
        theme: 'amber',
        rarity: 'common',
        bottomSpacing: 'spacious',
        art: makeArt('card-13.png', '124.48%', '118.27%', '-12.24%', '-9.14%'),
        stats: hasCoins
          ? [
              { val: mlnLabel, lbl: 'заработал Клуб' },
              { val: `${share}%`, lbl: 'ваша доля' },
            ]
          : [{ val: mlnLabel, lbl: 'Клубкоинов заработал Клуб' }],
        exportLines: hasCoins
          ? [`${mlnLabel} Клубкоинов заработал Клуб`, `Ваша доля — ${share}%`]
          : [`${mlnLabel} Клубкоинов заработал Клуб`],
      });
    }

    // 14. Ваш заработок (показываем ВСЕМ, включая 0)
    const coins = persona.clubcoins || 0;
    const c14 = getCard14Meta(coins);
    cards.push({
      id: 'card-14',
      num: 14,
      eyebrow: 'Клубкоины',
      title: 'Ваш заработок',
      subtitle: c14.subtitle,
      theme: c14.theme,
      rarity: c14.rarity,
      bottomSpacing: 'spacious',
      art: c14.art,
      stats: [{ val: fmt(coins), lbl: 'Клубкоинов за год' }],
      exportLines: [`${fmt(coins)} Клубкоинов за год`, c14.subtitle],
    });

    // 15. В тройке лучших
    if (persona.top3Review) {
      const r = persona.top3Review;
      cards.push({
        id: 'card-15',
        num: 15,
        eyebrow: 'Топ-3 года',
        title: 'В тройке лучших',
        subtitle: 'И это на один обзор!',
        theme: 'legendary',
        rarity: 'legendary',
        bottomSpacing: 'tight',
        art: makeArt('card-15.png', '89.61%', '100%', '5.2%', '0%'),
        reviewLink: { title: r.title, url: r.url || '#feed' },
        stats: [
          { val: fmt(r.comments), lbl: 'комментов' },
          { val: fmt(r.likes), lbl: 'лайков' },
          { val: fmt(r.reactions), lbl: 'реакций' },
        ],
        exportLines: [
          `«${r.title}»`,
          `${fmt(r.comments)} комментов · ${fmt(r.likes)} лайков · ${fmt(r.reactions)} реакций`,
        ],
      });
    }

    // 16. Какой вы гусь в этом году? (перевёртыш: рубашка с вопросом -> лицо с гусем)
    const goose = resolveGoose(persona);
    cards.push({
      id: 'card-16',
      num: 16,
      eyebrow: 'Твой тотем 2026',
      title: goose.name,
      titleSize: goose.titleSize || null,
      subtitle: goose.text,
      theme: goose.theme,
      rarity: goose.rarity,
      bottomSpacing: 'tight',
      isGooseCard: true,
      gooseVariant: goose.variant,
      art: goose.art,
      badge: goose.badge || null,
      stats: goose.stats || null,
      exportLines: [goose.name, goose.text],
    });

    return cards;
  }

  // 6 тестовых профилей для удобной проверки всех карточек, особых случаев и гусей
  const PERSONAS = [
    {
      id: 'power-author',
      label: 'Топ-автор (полная колода)',
      badge: 'Гусь с обложки',
      reactionsCount: 418,
      topReactionEmoji: '😮',
      reactionsTopPct: 2,
      likesGiven: 612,
      dislikesGiven: 29,
      ratingsReceived: 1840,
      antagonist: { nick: 'DarkSide_PC', initials: 'DS', color: '#e11d48', count: 8 },
      fan: { nick: 'Vova_Hardware', initials: 'VH', color: '#2563eb', count: 34 },
      commentsCount: 387,
      bestLikedComment: { id: 'c1', text: 'Если блок питания весит меньше килограмма, лучше использовать его как пресс-папье, а не ставить в сборку с RTX.', likes: 142 },
      mostDislikedComment: { id: 'c2', text: 'Честно говоря, 60 Гц в офисных мониторах — это всё ещё более чем достаточно для большинства задач.', dislikes: 19 },
      longestThread: { text: 'А стоит ли вообще переплачивать за PCIe 5.0 SSD в 2026 году, если в играх разница в пределах погрешности?', replies: 47 },
      usedReadingMode: true,
      repliedNeurogoose: true,
      bestSolutions: 6,
      reviewsCount: 14,
      reviewsTopPct: 3,
      newEditorPublished: true,
      earlyEditor: true,
      clubcoins: 128400,
      top3Review: {
        title: 'Большой тест 8 термопаст спустя год работы под нагрузкой',
        url: '#feed',
        comments: 312,
        likes: 894,
        reactions: 540,
      },
    },
    {
      id: 'mixed-cases',
      label: 'Особые случаи (драма + спор)',
      badge: 'Гусь-огнемёт',
      reactionsCount: 92,
      topReactionEmoji: '🤯',
      reactionsTopPct: 18,
      likesGiven: 140,
      dislikesGiven: 44,
      ratingsReceived: 390,
      antagonist: { nick: 'Alex_Overclock', initials: 'AO', color: '#9333ea', count: 11 },
      fan: { nick: 'Alex_Overclock', initials: 'AO', color: '#9333ea', count: 15 },
      commentsCount: 124,
      bestLikedComment: { id: 'same-1', text: 'Кастомное водяное охлаждение сейчас больше про эстетику, чем про реальный выигрыш по температурам.', likes: 68 },
      mostDislikedComment: { id: 'same-1', text: 'Кастомное водяное охлаждение сейчас больше про эстетику, чем про реальный выигрыш по температурам.', dislikes: 51 },
      longestThread: { text: 'Я правда не понимаю, зачем покупать корпус за 25 тысяч, если он стоит под столом.', replies: 29 },
      usedReadingMode: false,
      repliedNeurogoose: true,
      bestSolutions: 0,
      reviewsCount: 0,
      newEditorPublished: true,
      earlyEditor: false,
      clubcoins: 8400,
    },
    {
      id: 'helper-tech',
      label: 'Душа форума (техподдержка)',
      badge: 'Гусь из техподдержки',
      reactionsCount: 54,
      topReactionEmoji: '👍',
      reactionsTopPct: 26,
      likesGiven: 210,
      dislikesGiven: 3,
      ratingsReceived: 280,
      fan: { nick: 'Katya_Build', initials: 'KB', color: '#059669', count: 9 },
      commentsCount: 96,
      bestLikedComment: { id: 'h1', text: 'Проверь кабель питания CPU — часто 8-pin просто не дощёлкивается до конца за радиатором.', likes: 44 },
      mostDislikedComment: { id: 'h2', text: 'Иногда проще один раз переустановить Windows начисто, чем три вечера искать битую службу.', dislikes: 1 },
      usedReadingMode: true,
      repliedNeurogoose: false,
      bestSolutions: 11,
      reviewsCount: 2,
      reviewsTopPct: 22,
      newEditorPublished: false,
      clubcoins: 4250,
    },
    {
      id: 'critic-reader',
      label: 'Строгий критик',
      badge: 'Гусь с минусом',
      reactionsCount: 38,
      topReactionEmoji: '🤔',
      reactionsTopPct: 35,
      likesGiven: 12,
      dislikesGiven: 49,
      ratingsReceived: 65,
      antagonist: { nick: 'MarketingPro', initials: 'MP', color: '#dc2626', count: 14 },
      commentsCount: 27,
      mostDislikedComment: { id: 'cr1', text: 'Очередной релиз «только для фанатов», а цена как за флагман.', dislikes: 7 },
      usedReadingMode: true,
      repliedNeurogoose: false,
      bestSolutions: 0,
      reviewsCount: 0,
      newEditorPublished: false,
      clubcoins: 850,
    },
    {
      id: 'only-received',
      label: 'Тихая звезда (0 монет)',
      badge: 'Гусь с закладкой',
      reactionsCount: 0,
      likesGiven: 0,
      dislikesGiven: 0,
      ratingsReceived: 24,
      commentsCount: 0,
      usedReadingMode: true,
      repliedNeurogoose: false,
      bestSolutions: 0,
      reviewsCount: 0,
      newEditorPublished: false,
      clubcoins: 0,
    },
    {
      id: 'sleeper',
      label: 'Без активности (минимум)',
      badge: 'Неопознанный гусь',
      reactionsCount: 0,
      likesGiven: 0,
      dislikesGiven: 0,
      ratingsReceived: 0,
      commentsCount: 0,
      usedReadingMode: false,
      repliedNeurogoose: false,
      bestSolutions: 0,
      reviewsCount: 0,
      newEditorPublished: false,
      clubcoins: 0,
    },
  ];

  // Имитация списка статей на странице
  const SAMPLE_ARTICLES = [
    {
      tag: 'Обзоры',
      title: 'Тестируем компактные OLED-мониторы 27": стоит ли переплачивать за 360 Гц?',
      author: 'TechnoFox',
      views: '18,4K',
      comments: 142,
      bg: 'linear-gradient(135deg, #1d4ed8, #0f172a)',
    },
    {
      tag: 'Гайды',
      title: 'Сборка тихого ПК в формате ITX без перегрева и лишнего шума помп',
      author: 'SilentBuild',
      views: '12,1K',
      comments: 86,
      bg: 'linear-gradient(135deg, #059669, #064e3b)',
    },
    {
      tag: 'Железо',
      title: 'Почему термопрокладки деградируют быстрее, чем вы думаете — разбор за год',
      author: 'LabMaster',
      views: '27,9K',
      comments: 214,
      bg: 'linear-gradient(135deg, #c2410c, #431407)',
    },
    {
      tag: 'Обзоры',
      title: 'Механика до 8 000 ₽: сравнили 5 популярных клавиатур со смазанным свитчом',
      author: 'KeyCraft',
      views: '9,7K',
      comments: 63,
      bg: 'linear-gradient(135deg, #7c3aed, #1e1b4b)',
    },
    {
      tag: 'Новости',
      title: 'Новый блочный редактор Клуба вышел из беты: что изменилось для авторов',
      author: 'Редакция',
      views: '14,6K',
      comments: 109,
      bg: 'linear-gradient(135deg, #0891b2, #164e63)',
    },
    {
      tag: 'Вопросы',
      title: 'Как правильно выбрать роутер с Wi-Fi 7 для панельной квартиры 70 м²',
      author: 'NetWizard',
      views: '11,2K',
      comments: 78,
      bg: 'linear-gradient(135deg, #be185d, #3b0764)',
    },
  ];

  window.WrappedData = {
    CLUB_TOTALS,
    PERSONAS,
    SAMPLE_ARTICLES,
    buildDeck,
    makeGooseSvg,
  };
})();

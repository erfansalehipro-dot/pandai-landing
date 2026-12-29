import '../home-mock.css'
import { motion } from 'motion/react'

import { useContent } from '../lib/content'

// بازسازی صفحه خانه محصول طبق تصویر واقعی پندای. محتوای متنی و ابزارها از
// content.hero.mock می‌آید و در پنل مدیریت قابل ویرایش است.
export function DashboardMock() {
  const { mock } = useContent().hero
  return (
    <div className="lp-home" role="img" aria-label="نمای صفحه خانه پندای؛ دستیار هوشمند معلمان">
      <div className="lp-home-chrome">
        <span className="lp-home-dots" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span className="lp-home-title">{mock.windowTitle}</span>
        <span className="lp-home-menu" aria-hidden>
          <i />
          <i />
          <i />
        </span>
      </div>

      <div className="db-shell">
        <aside className="db-sidebar" aria-hidden>
          <div className="db-sidebrand">
            <img className="db-wordmark-img" src="/logo.svg" alt="پندای" />
            <span className="db-sidebrand-toggle">
              <img src="/icons/layout-web-9.svg" alt="" width={22} height={22} />
            </span>
          </div>

          <div className="db-sidecard">
            {[
              { icon: '/icons/edit.svg', label: 'چت جدید' },
              { icon: '/icons/file-text.svg', label: 'کتاب‌خانه' },
              { icon: '/icons/search.svg', label: 'جستجو' },
              { icon: '/icons/graduation-cap.svg', label: 'کلاس ها' },
            ].map((item) => (
              <span key={item.label} className="db-nav-item">
                <img className="db-icon" src={item.icon} alt="" />
                <span>{item.label}</span>
              </span>
            ))}
          </div>

          <div className="db-sidelist">
            <div className="db-section-label">کلاس ها</div>
            <div className="db-row" aria-hidden>
              <img className="db-icon" src="/icons/folder.svg" alt="" />
              <span className="grow">ده هشتاد و یک بهشتی</span>
              <img className="db-caret" src="/icons/angle-down-small.svg" alt="" aria-hidden />
            </div>
            <div className="db-children">
              <span className="db-row">
                <img className="db-icon" src="/icons/comments-dots.svg" alt="" />
                <span className="grow">جزوه منطق دهم</span>
              </span>
            </div>
            <div className="db-section-label">اخیرا</div>
            {mock.recentChats.filter(Boolean).map((chat) => (
              <span key={chat} className="db-row">
                <img className="db-icon" src="/icons/comments-dots.svg" alt="" />
                <span className="grow">{chat}</span>
              </span>
            ))}
          </div>

          <div className="db-sidefoot">
            <span className="db-nav-item">
              <img className="db-icon" src="/icons/settings.svg" alt="" />
              <span>تنظیمات</span>
            </span>
          </div>
        </aside>

        <div className="db-main">
          <div className="db-home-top">
            <span className="db-creditbadge">{mock.creditBadge}</span>
            <span className="db-planbadge">
              <img src="/icons/users-group.svg" alt="" aria-hidden />
              {mock.planBadge}
            </span>
          </div>

          <div className="db-empty">
            <div className="db-home-group">
              <div className="db-empty-intro">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.5 }}
                  className="db-greet-row"
                >
                  <span className="db-hexwrap" aria-hidden>
                    <img className="hex" src="/icons/pandai-hero.png" alt="" width={84} height={90} />
                  </span>
                  <div className="db-greet-col">
                    <p className="db-greet">
                      {mock.greeting}
                      {mock.greetingName ? ` ${mock.greetingName} ` : ' '}؛
                      <br />
                      {mock.greetingLine2}
                    </p>
                    <p className="db-greet-sub">{mock.greetingSub}</p>
                  </div>
                </motion.div>

                <div className="db-toolchips">
                  {mock.tools.map((tool, i) => (
                    <motion.span
                      key={tool.label}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.45 + i * 0.04, duration: 0.35 }}
                      className="db-toolchip-btn"
                    >
                      {tool.icon && <img src={tool.icon} alt="" aria-hidden />}
                      {tool.label}
                    </motion.span>
                  ))}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="db-composer"
              >
                <div className="db-composer-inputwrap">
                  <p>{mock.composerText}</p>
                </div>
                <div className="db-composer-bottom">
                  <span className="db-send" aria-hidden>
                    <img src="/icons/send.svg" alt="" />
                  </span>
                  <span className="db-spacer" />
                  <span className="db-classpill">
                    <span className="db-classpill-box">{mock.classLabel}</span>
                    <img className="db-caret" src="/icons/angle-down-small.svg" alt="" aria-hidden />
                  </span>
                  <span className="db-icon-btn" aria-hidden>
                    <img src="/icons/paperclip.svg" alt="" />
                  </span>
                </div>
              </motion.div>
            </div>

            <p className="db-disclaimer">{mock.disclaimer}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

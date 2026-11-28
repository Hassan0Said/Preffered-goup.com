import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Home, ArrowLeft, ArrowRight } from 'lucide-react';
import { useApp } from '../contexts/AppContext.jsx';

import './NotFound.css';

export function NotFound() {
  const { t, lang } = useApp();
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const isArabic = lang === 'ar';
  const BackIcon = isArabic ? ArrowRight : ArrowLeft;

  const copy = isArabic
    ? {
        title: 'الصفحة دي مش موجودة',
        text: 'الرابط ممكن يكون اتغير أو اتنقل أو فيه خطأ في الكتابة. ارجع للرئيسية أو للصفحة اللي كنت فيها.',
        back: 'الصفحة السابقة',
        code: 'خطأ 404',
      }
    : {
        title: "We can't find this page",
        text: 'The link may have changed, moved, or been typed incorrectly. Head back home or return to where you were.',
        back: 'Go back',
        code: 'Error 404',
      };

  const enter = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
        };

  return (
    <main className="nf">
      <div className="nf-grid" aria-hidden="true" />

      <div className="nf-inner">
        <motion.div className="nf-code" dir="ltr" aria-hidden="true" {...enter(0)}>
          <span className="nf-digit">4</span>
          <span className="nf-ring">
            <span className="nf-orbit">
              <span className="nf-dot" />
            </span>
          </span>
          <span className="nf-digit">4</span>
        </motion.div>

        <motion.div className="nf-body" {...enter(0.15)}>
          <p className="nf-badge">{copy.code}</p>
          <h1>{copy.title}</h1>
          <p className="nf-text">{copy.text}</p>

          <div className="nf-actions">
            <NavLink className="nf-btn nf-btn-primary" to="/">
              <Home size={18} />
              <span>{t.backHome}</span>
            </NavLink>
            <button type="button" className="nf-btn nf-btn-ghost" onClick={() => navigate(-1)}>
              <BackIcon size={18} />
              <span>{copy.back}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </main>
  );
}

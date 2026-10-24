import enHome from './en/home.js';
import enGanpati from './en/ganpati.js';
import enNavratri from './en/navratri.js';
import enRituals from './en/rituals.js';
import enAbout from './en/about.js';
import enContact from './en/contact.js';
import enCommon from './en/common.js';
import enSamagri from './en/samagri.js';
import enGallery from './en/gallery.js';
import enContactSuite from './en/contactSuite.js';
import enAnnualSeva from './en/annualSeva.js';
import enBirthday from './en/birthday.js';
import enDiwali from './en/diwali.js';

import hiHome from './hi/home.js';
import hiGanpati from './hi/ganpati.js';
import hiNavratri from './hi/navratri.js';
import hiRituals from './hi/rituals.js';
import hiAbout from './hi/about.js';
import hiContact from './hi/contact.js';
import hiCommon from './hi/common.js';
import hiSamagri from './hi/samagri.js';
import hiGallery from './hi/gallery.js';
import hiContactSuite from './hi/contactSuite.js';
import hiAnnualSeva from './hi/annualSeva.js';
import hiBirthday from './hi/birthday.js';
import hiDiwali from './hi/diwali.js';

import mrHome from './mr/home.js';
import mrGanpati from './mr/ganpati.js';
import mrNavratri from './mr/navratri.js';
import mrRituals from './mr/rituals.js';
import mrAbout from './mr/about.js';
import mrContact from './mr/contact.js';
import mrCommon from './mr/common.js';
import mrSamagri from './mr/samagri.js';
import mrGallery from './mr/gallery.js';
import mrContactSuite from './mr/contactSuite.js';
import mrAnnualSeva from './mr/annualSeva.js';
import mrBirthday from './mr/birthday.js';
import mrDiwali from './mr/diwali.js';

export const languages = [
  { code: 'en', label: 'English', active: true },
  { code: 'hi', label: 'हिन्दी', active: true },
  { code: 'mr', label: 'मराठी', active: true }
];

export const getContent = (lang = 'en') => {
  if (lang === 'hi') {
    return {
      home: hiHome,
      diwali: hiDiwali,
      navratri: hiNavratri,
      ganpati: hiGanpati,
      rituals: hiRituals,
      about: hiAbout,
      contact: hiContact,
      common: hiCommon,
      samagri: hiSamagri,
      gallery: hiGallery,
      contactSuite: hiContactSuite,
      annualSeva: hiAnnualSeva,
      birthday: hiBirthday
    };
  }
  if (lang === 'mr') {
    return {
      home: mrHome,
      diwali: mrDiwali,
      navratri: mrNavratri,
      ganpati: mrGanpati,
      rituals: mrRituals,
      about: mrAbout,
      contact: mrContact,
      common: mrCommon,
      samagri: mrSamagri,
      gallery: mrGallery,
      contactSuite: mrContactSuite,
      annualSeva: mrAnnualSeva,
      birthday: mrBirthday
    };
  }
  return {
    home: enHome,
    diwali: enDiwali,
    navratri: enNavratri,
    ganpati: enGanpati,
    rituals: enRituals,
    about: enAbout,
    contact: enContact,
    common: enCommon,
    samagri: enSamagri,
    gallery: enGallery,
    contactSuite: enContactSuite,
    annualSeva: enAnnualSeva,
    birthday: enBirthday
  };
};


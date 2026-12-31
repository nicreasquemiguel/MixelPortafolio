import React from 'react'
import { MdOutlineEmail } from "react-icons/md";
import { useTranslation } from 'react-i18next';
import Frame from './Frame';

const ContactMe = () => {
    const { t } = useTranslation("global")
    return (
        <section id='contact' aria-labelledby='contact-title' className='px-6 py-16 mx-auto max-w-7xl'>

            <h2 id="contact-title" className="mb-8 section-title">{t("contact.contact")} {t("contact.me")}</h2>
            <Frame name="contact" boxed={false}>
                <div className='grid grid-cols-1 gap-3 md:grid-cols-2'>

                    <div className='figma-frame flex flex-col justify-center p-6'>
                        <h3 className='mb-5 text-base font-semibold text-cream'>{t("contact.getInTouch")}</h3>
                        <div className='flex gap-3 items-center'>
                            <div className='flex justify-center items-center w-8 h-8 bg-ember/10 border border-ember/20 rounded'>
                                <MdOutlineEmail className='text-base text-ember' />
                            </div>
                            <div className='min-w-0'>
                                <p className='text-xs text-paper/60 uppercase tracking-[0.1em]'>{t("contact.email")}</p>
                                <p className='text-base text-white'>mixelthedev@<wbr/>gmail.com</p>
                            </div>
                        </div>
                    </div>

                    <form action="https://getform.io/f/bvrrqgxb" method="post" className='figma-frame flex flex-col gap-3 p-6'>
                        <div className='flex flex-col gap-1.5'>
                            <label htmlFor='name' className='text-xs font-medium text-paper/70 uppercase tracking-[0.1em]'>{t("contact.name")}</label>
                            <input
                                type='text' name='name' id='name' autoComplete='name' required
                                placeholder={t("contact.name")}
                                className='py-2 px-3 min-h-[44px] text-base text-paper bg-canvas rounded border border-paper/20 focus:border-ember transition-colors placeholder-paper/50'
                            />
                        </div>
                        <div className='flex flex-col gap-1.5'>
                            <label htmlFor='email' className='text-xs font-medium text-paper/70 uppercase tracking-[0.1em]'>{t("contact.email")}</label>
                            <input
                                type='email' name='email' id='email' autoComplete='email' required
                                placeholder={t("contact.email")}
                                className='py-2 px-3 min-h-[44px] text-base text-paper bg-canvas rounded border border-paper/20 focus:border-ember transition-colors placeholder-paper/50'
                            />
                        </div>
                        <div className='flex flex-col gap-1.5'>
                            <label htmlFor='message' className='text-xs font-medium text-paper/70 uppercase tracking-[0.1em]'>{t("contact.message")}</label>
                            <textarea
                                name='message' id='message' rows='4' required
                                placeholder={t("contact.message")}
                                className='py-2 px-3 min-h-[44px] text-base text-paper bg-canvas rounded border border-paper/20 focus:border-ember transition-colors resize-none placeholder-paper/50'
                            />
                        </div>
                        <button
                            type='submit'
                            className='btn btn-primary'
                        >
                            {t("contact.submit")}
                        </button>
                    </form>

                </div>
            </Frame>
        </section>
    )
}

export default ContactMe

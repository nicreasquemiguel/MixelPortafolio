import React from 'react'
import { AiFillLinkedin, AiFillGithub, AiFillInstagram } from 'react-icons/ai'

const Footer = () => {
  return (
    <footer className='border-t border-white/[0.06] text-center py-8 px-6'>
      <div className='flex items-center justify-center gap-2 mb-4'>
        <a aria-label="LinkedIn" className="p-2.5 text-white/70 hover:text-white transition-colors duration-150 text-2xl" href="https://www.linkedin.com/in/mixel/"><AiFillLinkedin /></a>
        <a aria-label="GitHub" className="p-2.5 text-white/70 hover:text-white transition-colors duration-150 text-2xl" href="https://github.com/nicreasquemiguel"><AiFillGithub /></a>
        <a aria-label="Instagram" className="p-2.5 text-white/70 hover:text-white transition-colors duration-150 text-2xl" href="https://www.instagram.com/mixeldev"><AiFillInstagram /></a>
      </div>
      <p className='text-xs text-white/60 uppercase tracking-[0.2em]'>Mixel © 2025</p>
    </footer>
  )
}

export default Footer
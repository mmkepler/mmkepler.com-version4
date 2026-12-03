import React from 'react'
import gapstyles from "../styles/gap.module.css"

export default function Gap() {
  return (
    <article id={gapstyles.gap}>
      <div className={gapstyles.holder}>
        <span className={gapstyles.spanleft}></span>
          <h2 className={gapstyles.title} tabIndex="0">My Resume Gap!</h2><span className={gapstyles.spanright}>
        </span>
      </div>
      <section className={gapstyles.section}>
        <div className={gapstyles.storywrap}>
          
        </div>
        
      </section>
    </article>
  )
}

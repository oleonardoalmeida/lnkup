"use client"

import { useEffect } from "react"
import styles from "../style"
import GetStarted from "./GetStarted"
import { robot } from "../assets"

const Hero = () => {
  useEffect(() => {
    const script = document.createElement("script")
    script.type = "module"
    script.src = "https://unpkg.com/@splinetool/viewer@1.10.57/build/spline-viewer.js"
    document.head.appendChild(script)

    return () => {
      document.head.removeChild(script)
    }
  }, [])

  return (
    <section id="home" className={`flex md:flex-row flex-col ${styles.paddingY}`}>
      <div className={`flex-1 ${styles.flexStart} flex-col xl:px-0 sm:px-16 px-6`}>
        <div className="flex flex-row justify-between items-center w-full">
          <h1 className="flex-1 font-poppins font-semibold ss:text-[72px] text-[52px] ss:leading-[100.8px] leading-[75px] text-turquoise">
            Soluções <br className="sm:block hidden" /> <span className="text-violet">sob medida</span>{" "}
          </h1>
          <div className="ss:flex hidden md:mr-4 mr-0">
            <GetStarted />
          </div>
        </div>

        <h2 className="font-poppins font-semibold ss:text-[68px] text-[52px] ss:leading-[100.8px] leading-[75px] w-full text-turquoise">
          para o seu negócio
        </h2>
        <p className={`${styles.paragraph} max-w-[470px] mt-5`}>Cada empresa é única.</p>
        <p className={`${styles.paragraph} max-w-[580px] mt-5`}>
          Nós criamos <strong>softwares personalizados</strong> e <strong>automações inteligentes</strong> integradas
          com <strong>IA</strong> para acelerar sua operação e reduzir custos.
        </p>
      </div>

      <div className={`flex-1 flex ${styles.flexCenter} md:my-0 my-10 relative`}>
        <img
          src={robot || "/placeholder.svg"}
          alt="Robô representando automação e inteligência artificial da LNKUP"
          className="w-[100%] h-[100%] relative z-[5]"
        />

        {/* Robozinho do Spline */}
        <div
          className="absolute z-[20] 
            top-[5%] left-[20%] w-[300px] h-[300px]
            sm:top-[10%] sm:left-[15%] sm:w-[450px] sm:h-[450px]
            flex items-center justify-center pointer-events-none"
        >
          <spline-viewer
            url="https://prod.spline.design/0rFRkuEkLTbk8tJm/scene.splinecode"
            className="w-full h-full pointer-events-none"
            style={{
              background: "transparent",
              border: "none",
              outline: "none",
              pointerEvents: "none",
              userSelect: "none",
              touchAction: "none",
            }}
          />
        </div>

        {/* Seus gradientes */}
        <div className="absolute z-[0] w-[40%] h-[35%] top-0 pink__gradient" />
        <div className="absolute z-[1] w-[80%] h-[80%] rounded-full white__gradient bottom-40" />
        <div className="absolute z-[0] w-[50%] h-[50%] right-20 bottom-20 blue__gradient" />
      </div>

      <div className={`ss:hidden ${styles.flexCenter}`}>
        <GetStarted />
      </div>
    </section>
  )
}

export default Hero

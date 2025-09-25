import { features } from "../constants"
import styles, { layout } from "../style"
import Button from "./Button"

const FeatureCard = ({ icon, title, content, index }) => (
  <article
    className={`flex flex-row p-6 rounded-[20px] ${index !== features.length - 1 ? "mb-6" : "mb-0"} feature-card`}
  >
    <div className={`w-[64px] h-[64px] rounded-full ${styles.flexCenter} bg-dimBlue`}>
      <img
        src={icon || "/placeholder.svg"}
        alt={`Ícone representando ${title}`}
        className="w-[50%] h-[50%] object-contain"
      />
    </div>
    <div className="flex-1 flex flex-col ml-3">
      <h3 className="font-poppins font-semibold text-white text-[18px] leading-[23.4px] mb-1">{title}</h3>
      <p className="font-poppins font-normal text-dimWhite text-[16px] leading-[24px]">{content}</p>
    </div>
  </article>
)

const Business = () => (
  <section id="features" className={layout.section} aria-labelledby="business-heading">
    <div className={layout.sectionInfo}>
      <h2 id="business-heading" className={styles.heading2}>
        Você cuida da estratégia, <br className="sm:block hidden" /> a LNKUP cuida da <strong>tecnologia</strong>.
      </h2>
      <p className={`${styles.paragraph} max-w-[490px] mt-5`}>
        Deixe o trabalho repetitivo e os processos manuais com a gente. Criamos <strong>aplicações web</strong> e{" "}
        <strong>automações inteligentes</strong> que liberam o seu time para focar no que realmente importa:{" "}
        <em>crescer o negócio</em>.
      </p>

      <Button styles={`mt-10`} />
    </div>

    <div className={`${layout.sectionImg} flex-col`}>
      {features.map((feature, index) => (
        <FeatureCard key={feature.id} {...feature} index={index} />
      ))}
    </div>
  </section>
)

export default Business

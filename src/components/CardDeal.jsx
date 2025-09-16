import { functions } from "../assets";
import styles, { layout } from "../style";
import Button from "./Button";

const CardDeal = () => (
  <section className={layout.section}>
    <div className={layout.sectionInfo}>
      <h2 className={styles.heading2}>
        Transformação prática <br className="sm:block hidden" /> em 3 passos.
      </h2>
      <p className={`${styles.paragraph} max-w-[470px] mt-5`}>
        Da avaliação até a entrega em produção: POC rápidas que geram valor mensurável em semanas.
      </p>

      <Button styles={`mt-10`} />
    </div>

    <div className={layout.sectionImg}>
      <img src={functions} alt="billing" className="w-[100%] h-[100%]" />
    </div>
  </section>
);

export default CardDeal;

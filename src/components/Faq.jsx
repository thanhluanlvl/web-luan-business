import RichText from './RichText';
import './Faq.css';

const Faq = ({ faqs }) => (
  <div className="faq">
    {faqs.map((faq) => (
      <details key={faq.question}>
        <summary><h3><RichText text={faq.question} /></h3></summary>
        <p><RichText text={faq.answer} /></p>
      </details>
    ))}
  </div>
);

export default Faq;

import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

export default function ContactContent() {
  return (
    <div className="mt-20 grid gap-12 lg:grid-cols-2">
      <ContactInfo />

      <ContactForm />
    </div>
  );
}
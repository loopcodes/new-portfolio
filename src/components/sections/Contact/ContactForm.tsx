import { motion } from "framer-motion";

import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import {
  formVariants,
} from "@/animations/contact";

export default function ContactForm() {
  return (
   <motion.form
    variants={formVariants}
    action="https://formsubmit.co/osuigwepaul.o@gmail.com"
    method="POST"
    className="space-y-6 rounded-3xl border border-zinc-800 bg-zinc-900 p-8"
>

      <input
        type="hidden"
        name="_captcha"
        value="false"
      />

      <input
        type="hidden"
        name="_subject"
        value="New Portfolio Contact"
      />

      <input
        type="hidden"
        name="_template"
        value="table"
      />

      <input
        type="hidden"
        name="_next"
        value="https://paulosuigwe.site/thank-you"
      />

      <div className="grid gap-6 md:grid-cols-2">
        <Input
          label="Name"
          name="name"
          placeholder="John Doe"
          autoComplete="name"
          required
        />

        <Input
          label="Email"
          type="email"
          name="email"
          placeholder="john@example.com"
          autoComplete="email"
          required
        />
      </div>

      <Input
        label="Subject"
        name="subject"
        placeholder="Any Inquiries?"
        required
      />

      <Textarea
        label="Message"
        name="message"
        rows={6}
        placeholder="What do you have for me today..."
        required
      />

      <Button
        type="submit"
        className="w-full"
      >
        Send Message
      </Button>
  
</motion.form>
  );
}






'use client';

import { motion } from 'framer-motion';

const iconPaths: Record<string, string> = {
  mail:
    'M19.5 3.3v11.1c0 .8-.3 1.5-.8 2.1-.2.3-.5.4-.9.4-.8-.1-1.5-.5-2.1-.8v-4.9h-5v4.9c-.1.3-.5.4-.9.4-.6 0-1.1-.3-1.5-.8-.5-.5-.8-1.2-.8-2.1v-11c0-.8.3-1.5.8-2.1.2-.3.5-.4.9-.4s.7 0 .9.4c.5.3.9 1 .9 2.1v4.4h5v-4.4c0-.1.4-.7 1-.9 .3-.1.5 0 .7-.3 1-1.3 1.5-3 1.5-4.7v-1.2c0-.4-.2-.7-.5-1m-4 12c-.4 0-.8-.2-1-.5-.3-.4-.4-1-.4-1.6v-6c0-.4.1-.8.4-1s.6-.3 1-.5c.2 0 .4 0 .6.1.4.2.7.6.8 1h.1v5.9c0 .4-.1.8-.3 1.2-.1.4-.4.8-.6 1-.2.3-.6.5-.9.5ZM6.3 14c-.4 0-.7-.2-.9-.5-.1-.3-.1-.7 0-1l1-1c.1-.1.2-.2.4-.2h1l1-1c.2-.2.4-.3.6-.3h1c.2 0 .4.1.6.3l1 1c.1.1.2.2.3.3.1.1.2.3.2.5v1c0 .3-.1.7-.3 1-.1.3-.4.5-.7.5-.2 0-.4-.1-.6-.2l-1-1c-.2-.2-.4-.3-.6-.3H8l-1 1c-.2.2-.4.3-.6.3h-.1c-.2 0-.4-.1-.5-.3-.1-.2-.1-.5-.1-.7v-1c0-.2 0-.4.1-.6s.2-.3.3-.4.3-.2.5-.2h1l1-1c.2-.2.5-.3.8-.3h1c.3 0 .5.1.7.3l1 1c.1.1.2.2.3.4.1.2.1.4.1.7v1c0 .3-.1.6-.3.9-.2.3-.4.5-.7.5-.2 0-.5-.1-.7-.3m11.3-6c0-.1 0-.3-.1-.4l-5-5c-.2-.2-.5-.3-.8-.3s-.6.1-.8.3l-5 5c-.2.2-.3.4-.3.7v.2c0 .3.1.7.3 1 .2.3.4.5.7.5h.1c.2 0 .4-.1.6-.2l1-1c.2-.2.4-.3.6-.3h1c.2 0 .4.1.6.3l1 1c.1.1.2.2.3.4.1.2.1.4.1.7v1c0 .3-.1.7-.3 1-.1.3-.4.5-.7.5-.2 0-.4-.1-.6-.2l-1-1c-.2-.2-.4-.3-.6-.3h-1c-.2 0-.4-.1-.6-.3l-5-5c-.2-.2-.3-.4-.3-.7v-.2c0-.3.1-.7.3-1 .1-.3.3-.5.6-.5h1c.3 0 .5.1.7.3l1 1c.1.1.2.2.3.4.1.2.1.4.1.7v1c0 .3-.1.6-.3.9-.2.3-.4.5-.7.5-.2 0-.5-.1-.7-.3Z',
  phone:
    'M18.4 2.2c-2.6 0-5.2.4-7.7 1.2-2.1.6-4 1.4-5.5 2.4-1.5 1-2.5 2.4-3.1 4-.6 1.6-.8 3.3-.5 5l.1.4c.1.3 0 .7-.2.9-.6.7-.8 1.7-.4 2.6.2.4.6.8 1.1 1 .9.4 1.9.5 2.8.2 2-.7 3.8-1.7 5.3-2.8 1.2-.9 2.2-1.9 3-2.9 1-1.1 1.8-2.2 2.5-3.4 1-1.4 1.6-3 1.7-4.7.1-.2.2-.4.2-.7l-.1-.5c0-.3 0-.6-.2-.8s-.5-.4-.8-.5c-3-.9-5.8-1.2-8.5-.7-2.8.5-5.2 2-7.1 4.1-.9 1-1.6 2.3-2 3.6-.6 2-.5 4 .3 6 .4 1 .9 2 1.5 2.8 1.1 1.4 2.5 2.4 4 2.7 1.5.3 3 .2 4.4-.2 1.6-.5 3-1.3 4-2.3s2.1-2 2.6-3.2c.6-1.5.8-3 .6-4.6 0-.2-.1-.4-.2-.6-3.1-2.5-6.6-3.6-10.1-2.5-3.1.9-5.7 2.9-7.5 5.4-.9 1.2-1.6 2.6-2.1 4-.8 2.4-.8 4.9 0 7.2.4 1 .8 2 1.4 2.9 1.1 1.8 2.6 3.3 4.3 4.1 1.7.8 3.5 1.1 5.2 1.1 1.2 0 2.4-.1 3.6-.4 2-.5 3.8-1.2 5.3-2.1 1.1-.7 2-1.5 2.7-2.4 1-1 1.8-2.1 2.3-3.3 1-2.2.9-4.5.2-6.8-.2-.7-.3-1.3-.5-1.9m-3.9 9c-1.1 0-2-.6-2.3-1.4-.2-.5-.1-1 .1-1.5.3-.7.9-1.3 1.6-1.7s1.6-.1 2.3.5l.8.8c.6.5.6 1.4.1 2s-1.4.5-2 .5Z',
  location:
    'M11 1c-3.9 0-7 3.1-7 7 0 2.3 1 4.3 2.7 5.7l-.3 4c-.1 1.1.5 2.2 1.6 2.5h10c1-.3 1.7-1.4 1.6-2.5l-.3-4c1.7-1.4 2.7-3.4 2.7-5.7 0-3.9-3.1-7-7-7Zm0 12c-2.8 0-5-2.2-5-5s2.2-5 5-5 5 2.2 5 5-2.2 5-5 5Z',
};

function Icon({ name }: { name: string }) {
  const d = iconPaths[name];
  if (!d) return null;
  return <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 shrink-0" aria-hidden="true"><path d={d} /></svg>;
}

export default function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 px-6 bg-gradient-to-b from-black via-neutral-900 to-neutral-700 text-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-serif font-bold mb-4 tracking-tight">
            Contact Me
          </h2>
          <div className="w-16 h-[2px] bg-neutral-300 mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="grid lg:grid-cols-2 gap-12 items-start"
        >
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="space-y-3">
              <h3 className="text-2xl font-serif font-bold mb-2">Get In Touch</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Got a project in mind or just want to say hello? Reach out via email
                or connect with me on socials.
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center">
                  <Icon name="mail" />
                </div>
                <div>
                  <div className="text-sm font-medium text-neutral-300">Email</div>
                  <div className="text-white">tg3300659@gmail.com</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center">
                  <Icon name="phone" />
                </div>
                <div>
                  <div className="text-sm font-medium text-neutral-300">Phone</div>
                  <div className="text-white">+1 (000) 000-0000</div>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center">
                  <Icon name="location" />
                </div>
                <div>
                  <div className="text-sm font-medium text-neutral-300">Location</div>
                  <div className="text-white">Kathmandu, Nepal</div>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <a
                href="https://github.com/hasantram7-hash"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center hover:bg-neutral-700 transition-colors"
              >
                <Icon name="github" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center hover:bg-neutral-700 transition-colors"
              >
                <Icon name="instagram" />
              </a>
              <a
                href="https://linkedin.com/in/ram-hem-7874b5384/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center hover:bg-neutral-700 transition-colors"
              >
                <Icon name="linkedin" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="max-w-md"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert('Message sent! (Demo)');
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-neutral-400 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-3 rounded-md bg-neutral-900 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-400 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-400 mb-1">
                  Your Email
                </label>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-4 py-3 rounded-md bg-neutral-900 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-400 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-400 mb-1">
                  Your Message
                </label>
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  className="w-full px-4 py-3 rounded-md bg-neutral-900 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-400 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-md bg-neutral-400 text-black font-medium hover:bg-neutral-300 transition-colors"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
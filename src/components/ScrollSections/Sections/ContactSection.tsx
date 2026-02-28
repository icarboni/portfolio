import { Button } from "@/components/ui/button";
import Section from "./Section";

const ContactSection = () => {
  return (
    <Section>
      <h1 className="text-6xl font-extrabold leading-snug"></h1>
      <h2 className="text-5xl font-bold">Contact me</h2>
      <div className="mt-8 p-8 rounded-md bg-white w-96 max-w-full">
        <form>
          <label
            htmlFor="name"
            className="font-medium text-gray-900 block mb-1 text-sm"
          >
            Name
          </label>
          <input
            type="text"
            name="name"
            id="name"
            className="block w-full rounded-md border-0 text-gray-900 shadow-sm"
          />

          <label
            htmlFor="email"
            className="font-medium text-gray-900 block mb-1"
          >
            Email
          </label>
          <input
            type="text"
            name="email"
            id="email"
            className="block w-full rounded-md border-0 text-gray-900 shadow-sm"
          />

          <label
            htmlFor="message"
            className="font-medium text-gray-900 block mb-1"
          >
            Message
          </label>
          <input
            type="text"
            name="message"
            id="message"
            className="block w-full rounded-md border-0 text-gray-900 shadow-sm"
          />
          <Button className="bg-indigo-600 text-white p-2 mt-2">Submit</Button>
        </form>
      </div>
    </Section>
  );
};

export default ContactSection;

import { contactDetails } from "../../pages/Home/ContactDetails";

export default function Footer() {
  return <footer>
    <span>© {new Date().getFullYear()} Subash Raja</span>
    {contactDetails.map(({name, link}) => <a key={link} href={link}>{name}</a>)}
    <a href="mailto:subashraja2001@gmail.com">Email</a>
  </footer>;
}

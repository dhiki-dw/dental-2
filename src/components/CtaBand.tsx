import Link from "next/link";
import { business } from "@/lib/site";
import { Arrow, Phone, SmileArc } from "./Icons";

export function CtaBand({ title = "Your next checkup is two minutes away.", service }: { title?: string; service?: string }) {
  return (
    <section className="section--tight">
      <div className="container">
        <div className="cta-band reveal">
          <SmileArc className="smile" />
          <h2>{title}</h2>
          <div className="actions">
            <Link className="btn" href={service ? `/book?service=${service}` : "/book"}>
              Book online <Arrow className="arrow" />
            </Link>
            <a className="btn btn--ghost" href={`tel:${business.phone}`}>
              <Phone /> {business.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

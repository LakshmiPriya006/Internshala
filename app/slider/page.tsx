import Marquee from "react-fast-marquee";

export default function SingleImageMarquee() {
  return (
    <div className="bg-[#002f6c] py-8">
      <Marquee speed={50} gradient={false}>
        <img src="https://internshala.com/static/images/homepage/companies_strip.webp" className="h-14 mx-4" alt="Scrolling Logo" />
        <img src="https://internshala.com/static/images/homepage/companies_strip.webp" className="h-14 mx-4" alt="Scrolling Logo" />
        <img src="https://internshala.com/static/images/homepage/companies_strip.webp" className="h-14 mx-4" alt="Scrolling Logo" />
        <img src="https://internshala.com/static/images/homepage/companies_strip.webp" className="h-14 mx-4" alt="Scrolling Logo" />
      </Marquee>
    </div>
  );
}

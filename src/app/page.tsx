
// import About from "./about/page";
// import Contact from "./contact/page";

// import Herosection from "./herosection/page";
// import Projectshow from "./projectshoow/page";
// import Skill from "./skill/page";




// export default function Home() {
//   return (
// <div>
// <Herosection/>
// <About/>
// <Skill/>
// <Projectshow/>
// <Contact/>
// </div>
//   );
// }

import About from "./about/page";
import Contact from "./contact/page";
import Herosection from "./herosection/page";
import Projectshow from "./projectshoow/page";
import Skill from "./skill/page";

export default function Home() {
  return (
    <div className="container mx-auto px-4">
      <Herosection />
      <About />
      <Skill />
      <Projectshow />
      <Contact />
    </div>
  );
}

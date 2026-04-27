import Navbar from "./components/Navbar";
import SectionTitle from "./components/SectionTitle";
import Card from "./components/Card";

function App() {

  // 📊 Static Data
  const courses = [
    { name: "B.Tech", duration: "4 Years" },
    { name: "BCA", duration: "3 Years" },
    { name: "MBA", duration: "2 Years" },
    { name: "BBA", duration: "3 Years" },
  ];

  const fees = [
    { course: "B.Tech", fee: "₹1,00,000 / year" },
    { course: "BCA", fee: "₹60,000 / year" },
    { course: "MBA", fee: "₹1,50,000 / year" },
    { course: "BBA", fee: "₹70,000 / year" },
  ];

  const contacts = [
    { dept: "Computer Science", email: "cs@college.com" },
    { dept: "Management", email: "mba@college.com" },
    { dept: "Arts", email: "arts@college.com" },
  ];

  return (
    <div className="font-sans">
      <Navbar />

      {/* Header */}
      <div className="text-center py-10 bg-gray-100">
        <h1 className="text-3xl font-bold">My College</h1>
        <p className="text-gray-600 mt-2">Welcome to our college website</p>
      </div>

      {/* Courses */}
      <section id="courses" className="p-6 max-w-5xl mx-auto">
        <SectionTitle title="Courses" />
        <div className="grid md:grid-cols-2 gap-4">
          {courses.map((c, index) => (
            <Card key={index}>
              <h3 className="font-semibold">{c.name}</h3>
              <p className="text-gray-600">{c.duration}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Fees */}
      <section id="fees" className="p-6 bg-gray-50">
        <SectionTitle title="Fees" />
        <div className="max-w-5xl mx-auto">
          <table className="w-full border">
            <thead className="bg-gray-200">
              <tr>
                <th className="p-2 border">Course</th>
                <th className="p-2 border">Fees</th>
              </tr>
            </thead>
            <tbody>
              {fees.map((f, index) => (
                <tr key={index}>
                  <td className="p-2 border">{f.course}</td>
                  <td className="p-2 border">{f.fee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Admissions */}
      <section id="admissions" className="p-6 max-w-5xl mx-auto">
        <SectionTitle title="Admissions" />
        <p className="mb-2">
          <strong>Eligibility:</strong> 12th pass (UG), Graduation (PG)
        </p>
        <p>
          <strong>Process:</strong> Apply → Verify → Confirm
        </p>
      </section>

      {/* Contact */}
      <section id="contact" className="p-6 bg-gray-50">
        <SectionTitle title="Contact" />
        <div className="max-w-5xl mx-auto space-y-2">
          {contacts.map((c, index) => (
            <div key={index}>
              <strong>{c.dept}:</strong>{" "}
              <a href={`mailto:${c.email}`} className="text-blue-600">
                {c.email}
              </a>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

export default App;
// Read-only view of everything a user submitted in the consultation form.
const Field = ({ label, value }) => (
  <div>
    <p className="text-xs uppercase tracking-wide text-gray-400">{label}</p>
    <p className="text-sm text-gray-700 whitespace-pre-line">{value || "—"}</p>
  </div>
);

const Section = ({ title, children }) => (
  <div className="border-t border-gray-100 pt-4">
    <h3 className="font-semibold text-gray-800 mb-3">{title}</h3>
    <div className="grid sm:grid-cols-2 gap-4">{children}</div>
  </div>
);

const ConsultationDetails = ({ consultation }) => {
  const c = consultation;
  const person = c.userId && typeof c.userId === "object" ? c.userId : null; // populated for admin/adviser
  return (
    <div className="space-y-4">
      <Section title="Personal Information">
        {person && <Field label="Name" value={person.name} />}
        {person && <Field label="Email" value={person.email} />}
        {person && <Field label="Phone" value={person.phone} />}
        <Field label="Age" value={c.age} />
        <Field label="Gender" value={c.gender} />
        <Field label="Location" value={c.location} />
      </Section>
      <Section title="Food Preferences">
        <Field label="Food Preference" value={c.foodPreference} />
        <Field label="Foods Usually Avoided" value={c.foodsAvoided} />
      </Section>
      <Section title="Daily Food Pattern">
        <Field label="Breakfast" value={c.breakfast} />
        <Field label="Lunch" value={c.lunch} />
        <Field label="Dinner" value={c.dinner} />
        <Field label="Snacks" value={c.snacks} />
      </Section>
      <Section title="Food Difficulties & Allergies">
        <Field label="Food Difficulties" value={c.foodDifficulties} />
        <Field label="Food Allergies" value={c.allergies} />
      </Section>
      <Section title="Consultation">
        <Field label="Primary Requirement" value={c.consultationRequirement} />
        <Field label="Additional Information" value={c.additionalInformation} />
        <Field label="Assigned Adviser" value={c.assignedAdviser?.name || "Not assigned yet"} />
        <Field label="Current Status" value={c.status} />
      </Section>
    </div>
  );
};

export default ConsultationDetails;

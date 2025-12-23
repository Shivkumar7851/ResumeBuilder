import React from 'react'

const Section = ({ title, children }) => (
    <div className="mb-4">
        <h3 className="text-sm font-semibold uppercase border-b pb-1 mb-2">
            {title}
        </h3>
        {children}
    </div>
)

const ResumePreview = ({ resume }) => {
    if (!resume) return null

    const {
        profileInfo,
        contactInfo,
        workExperience,
        education,
        skills,
        projects,
        certifications,
        languages,
        interests
    } = resume

    return (
        <div className="bg-white p-6 rounded shadow text-sm">

            {/* ===== HEADER ===== */}
            <div className="text-center mb-5">
                <img
                    src={profileInfo?.profilePreviewUrl}
                    alt="profile"
                    className="w-24 h-24 rounded-full mx-auto"
                />
                <h1 className="text-2xl font-bold mt-2">
                    {profileInfo?.fullName}
                </h1>
                <p className="text-gray-600">
                    {profileInfo?.designation}
                </p>
            </div>

            {/* ===== CONTACT ===== */}
            <Section title="Contact">
                <p>Email: {contactInfo?.email || '—'}</p>
                <p>Phone: {contactInfo?.phone || '—'}</p>
                <p>Location: {contactInfo?.location || '—'}</p>
                <p>LinkedIn: {contactInfo?.linkedIn || '—'}</p>
                <p>GitHub: {contactInfo?.github || '—'}</p>
                <p>Website: {contactInfo?.website || '—'}</p>
            </Section>

            {/* ===== SUMMARY ===== */}
            {profileInfo?.summary && (
                <Section title="Summary">
                    <p>{profileInfo.summary}</p>
                </Section>
            )}

            {/* ===== WORK EXPERIENCE ===== */}
            {workExperience?.length > 0 && (
                <Section title="Work Experience">
                    {workExperience.map((exp, i) => (
                        <div key={i} className="mb-2">
                            <p className="font-medium">{exp.role}</p>
                            <p className="text-gray-600">
                                {exp.company} • {exp.duration}
                            </p>
                            <p>{exp.description}</p>
                        </div>
                    ))}
                </Section>
            )}

            {/* ===== EDUCATION ===== */}
            {education?.length > 0 && (
                <Section title="Education">
                    {education.map((edu, i) => (
                        <div key={i} className="mb-2">
                            <p className="font-medium">{edu.degree}</p>
                            <p className="text-gray-600">
                                {edu.institution} • {edu.year}
                            </p>
                        </div>
                    ))}
                </Section>
            )}

            {/* ===== SKILLS ===== */}
            {skills?.length > 0 && (
                <Section title="Skills">
                    <div className="flex flex-wrap gap-2">
                        {skills.map((skill, i) => (
                            <span
                                key={i}
                                className="px-2 py-1 bg-gray-200 rounded text-xs"
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </Section>
            )}

            {/* ===== PROJECTS ===== */}
            {projects?.length > 0 && (
                <Section title="Projects">
                    {projects.map((project, i) => (
                        <div key={i} className="mb-2">
                            <p className="font-medium">{project.title}</p>
                            <p>{project.description}</p>
                            <p className="text-gray-600">{project.techStack}</p>
                        </div>
                    ))}
                </Section>
            )}

            {/* ===== CERTIFICATIONS ===== */}
            {certifications?.length > 0 && (
                <Section title="Certifications">
                    <ul className="list-disc pl-5">
                        {certifications.map((cert, i) => (
                            <li key={i}>{cert}</li>
                        ))}
                    </ul>
                </Section>
            )}

            {/* ===== LANGUAGES ===== */}
            {languages?.length > 0 && (
                <Section title="Languages">
                    <p>{languages.join(', ')}</p>
                </Section>
            )}

            {/* ===== INTERESTS ===== */}
            {interests?.length > 0 && (
                <Section title="Interests">
                    <p>{interests.join(', ')}</p>
                </Section>
            )}

        </div>
    )
}

export default ResumePreview

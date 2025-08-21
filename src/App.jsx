import {useState} from 'react';

function PortfolioCard({
                           name,
                           jobTitle,
                           description,
                           skills,
                           profileColor,
                           isOnline,
                           theme
                       }) {

    const [isHovered, setIsHovered] = useState(false);

    const [isContactClicked, setIsContactClicked] = useState(false);


    const themes = {
        light: {
            background: '#ffffff',
            text: '#333333',
            extSecondary: '#666666',
            border: '#e0e0e0',
            buttonBg: '#007bff',
            buttonText: '#ffffff'
        },
        dark: {
            background: '#2d2d2d',
            text: '#ffffff',
            textSecondary: '#b0b0b0',
            border: '#555555',
            buttonBg: '#4dabf7',
            buttonText: '#ffffff'
        }
    };


    const currentTheme = themes.dark; // TODO: Fix this to use the theme prop


    const cardStyle = {
        // TODO: Add all card styling properties
        width: '300px',
        padding: '24px',
        borderRadius: '12px',
        border: `1px solid ${currentTheme.border}`,
        backgroundColor: currentTheme.background,
        boxShadow: isHovered ? '0px 8px 16px rgba(0, 0, 0, 0.4)' : '0px 4px 8px rgba(0, 0, 0, 0.2)',
        transform: isHovered ? 'scale(1.02)' : 'scale(1)',
    };


    const profileStyle = {
        width: '80px',
        height: '80px',
        borderRadius: '50%',
        backgroundColor: profileColor,
        position: 'relative',
        textAlign: 'center',
        // etc...
    };


    const statusStyle = {
        // TODO: Add status indicator styling
        position: 'absolute, bottom-right',
        bottom: '5px',
        right: '5px',
        width: '16px',
        height: '16px',
        backgroundColor: isOnline ? '#28a745' : '#6c757d'

    };

    const nameStyle = {
        fontSize: '24px, bold',
        textAlign: 'center'
    };

    const jobTitleStyle = {
        fontSize: '16px',
        secondaryColor: '#333333',
        textAlign: 'center'

    };

    const descriptionStyle = {
        fontSize: '14px',
        lineHeight: '1.5',
        textAlign: 'center'
    };

    const skillsContainerStyle = {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '6px',
        justifyContent: 'center',
        marginBottom: '20px'
    };

    const skillBadgeStyle = {
        // TODO: Add skill badge styling
        color: 'yellow',
        padding: '4px',
        borderRadius: '12px',

    };


    const buttonStyle = {
        width: '100%',
        padding: '12px',
        backgroundColor: isContactClicked ? '#28a745' : currentTheme.buttonBg,
        // etc...
    };


    const handleContactClick = () => {
        // TODO: Implement contact click handler
        setIsContactClicked(true);
        setTimeout(() => {
            setIsContactClicked(false);
        }, 2000);
    };

    return (
        <div
            style={cardStyle}
            onMouseEnter={() => {
                setIsHovered(true);
            }}
            onMouseLeave={() => {
                setIsHovered(false);
            }}
        >
            {/* Profile Picture with Online Status */}
            <div style={profileStyle}>
                {name.charAt(0).toUpperCase()}

                <div style={statusStyle}></div>
            </div>

            <h2 style={nameStyle}>{name}</h2>
            <p style={jobTitleStyle}>{jobTitle}</p>


            <p style={descriptionStyle}>{description}</p>


            <div style={skillsContainerStyle}>
                {skills.map((skill, index) => (
                    <span key={index} style={skillBadgeStyle}>{skill}</span>
                ))}
            </div>

            <button
                style={buttonStyle}
                onClick={() => {
                    if (!isContactClicked) setIsContactClicked(true);
                }}
                disabled={isContactClicked}
            >
                {isContactClicked ? "Message Sent!" : "Contact Me"}
            </button>
        </div>
    );
}


function App() {
    return (
        <div style={{
            padding: '40px',
            backgroundColor: '#f5f5f5',
            minHeight: '100vh',
            display: 'flex',
            gap: '20px',
            flexWrap: 'wrap',
            justifyContent: 'center'
        }}>
            <PortfolioCard
                name="Jane Doe"
                jobTitle="Frontend Developer"
                description="Passionate developer with 3 years of experience in React and JavaScript."
                skills={["React", "JavaScript", "CSS", "Node.js"]}
                profileColor="#4A90E2"
                isOnline={true}
                theme="light"
            />

            <PortfolioCard
                name="John Smith"
                jobTitle="UI/UX Designer"
                description="Creative designer focused on user-centered design and modern interfaces."
                skills={["Figma", "Adobe XD", "Prototyping", "User Research"]}
                profileColor="#E24A4A"
                isOnline={false}
                theme="dark"
            />
        </div>
    );
}

export default App;
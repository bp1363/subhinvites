import {
    FaClipboardList,
    FaPaintBrush,
    FaEdit,
    FaDownload,
  } from "react-icons/fa";
  
  import styles from "./WhyChooseUs.module.css";
  
  const WhyChooseUs = () => {
    const features = [
      {
        icon: <FaClipboardList />,
        title: "1000+ Templates",
        desc: "Choose from hundreds of invitation designs.",
      },
      {
        icon: <FaPaintBrush />,
        title: "Personalized Designs",
        desc: "Customized invitations for every occasion.",
      },
      {
        icon: <FaEdit />,
        title: "Unlimited Edits",
        desc: "Modify your invitation until you're satisfied.",
      },
      {
        icon: <FaDownload />,
        title: "Easy Download",
        desc: "Download and share instantly.",
      },
    ];
  
    return (
      <section className={styles.section}>
        <h2>Why Choose SubhInvites?</h2>
  
        <div className={styles.grid}>
          {features.map((item, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.icon}>{item.icon}</div>
  
              <h3>{item.title}</h3>
  
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    );
  };
  
  export default WhyChooseUs;
const Footer = () => {
  return (
    <footer style={styles.footer}>
      <p style={styles.text}>
        © {new Date().getFullYear()} Crest Team. All rights reserved.
      </p>
    </footer>
  );
};

const styles = {
  footer: {
    marginTop: "auto",
    padding: "16px",
    backgroundColor: "#7f7f7f",
    color: "#1604a7",
    textAlign: "center",
  },
  text: {
    margin: 0,
    fontSize: "14px",
  },
};

export default Footer;

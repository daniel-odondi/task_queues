
import { Button, Container, Card } from "react-bootstrap";
import { Check } from "lucide-react";

export default function AccountReady() {
  const handleCreateProfile = () => {
    // Replace with your actual profile route
    window.location.href = "/create-profile";
  };

  const handleLater = () => {
    // Replace with your preferred destination
    window.location.href = "/dashboard";
  };

  return (
    <Container fluid className="account-ready-page">
      <Card className="account-ready-card">
        <div className="success-icon">
          <Check size={31} strokeWidth={2} />
        </div>

        <h1 className="account-ready-title">
          Your account is ready
        </h1>

        <p className="account-ready-description">
          Your email is verified. Next, build your profile so you
          can start applying for jobs. It takes about 10
          minutes.
        </p>

        <Button
          
          className="create-profile-button"
          type="submit"
          style={{
              backgroundColor: "#8dbd2e",
              borderColor: "#8dbd2e",
              }}
          onClick={handleCreateProfile}
        >
          Create my profile
        </Button>

        <button
          type="button"
          className="later-button"
          onClick={handleLater}
        >
          I’ll do it later
        </button>
      </Card>
    </Container>
  );
}

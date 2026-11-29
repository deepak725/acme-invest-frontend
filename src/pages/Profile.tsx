import { useEffect, useState } from "react";
import { Container, Row, Col, Form, Button, Spinner } from "react-bootstrap";
import useRestApi from "../utils/hooks/useRestAPIHook";
import { useUser } from "../context/useUser";
import Navbar from "../components/common/Navbar";
import { logError } from "../utils/logging";
import { endpoints } from "../utils/endpoints";
import toast from "react-hot-toast";

const Profile = () => {
  const { user, updateUser } = useUser();
  const { makeApiCall } = useRestApi();
  const [isLoading, setIsLoading] = useState(false);
  const [profilePicture, setProfilePicture] = useState<string | null>(user.picture || null);
  const [username, setUsername] = useState(user.username || "");
  const [email, setEmail] = useState(user.email || "");
  const [emailFrequency, setEmailFrequency] = useState(user.userType || "daily");
  const [changesDitacted,setChangesDitacted] = useState(false);
  // const fileInputRef = useRef<HTMLInputElement>(null);

  // // const handleUploadClick = () => {
  // //   if (fileInputRef.current) {
  // //     fileInputRef.current.click();
  // //   }
  // // };

  // const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
  //   const file = e.target.files?.[0];
  //   if (file) {
  //     const reader = new FileReader();
  //     reader.onload = (event) => {
  //       if (event.target?.result) {
  //         setProfilePicture(event.target.result as string);
  //       }
  //     };
  //     reader.readAsDataURL(file);
  //   }
  // };
  async function fetchUserData() {
    // Check if user data is already in context
    // Fetch user data if not present in context
    const token = localStorage.getItem("jwt");
    if (token) {
      try {
        const response = await makeApiCall(endpoints.getUserByToken, undefined, {
          Authorization: `Bearer ${token}`,
        });
        const res = response.user ?? null;

        updateUser({
          ...res,
          jwt: token,
        }); // Use updateUser to update the context with fetched data
        // }
      } catch (error) {
        console.error("Error fetching user data:", error);
        logError(`Error fetching user data : ${error}`, "Navbar.tsx", "fetchUserData");
      }
    }
  }

  useEffect(()=>{
    if(user.email.length > 0 && user.username.length > 0 && user.userType &&user.userType.length > 0 &&  user.picture &&user.picture.length > 0 && email.length === 0 && username.length === 0)
    {
      setEmail(user.email)
      setUsername(user.username);
      setEmailFrequency(user.userType);
      setProfilePicture(user.picture);
    }
  },[user]);

  const handleNotificationChange = (id: string) => {
    const subscribed_alerts = user.subscribed_alerts;
    subscribed_alerts.map((res) => {
      if (res.document_id === id) {
        res.subscribed = !res.subscribed;
      }
    });
    updateUser({
      subscribed_alerts: subscribed_alerts,
    });
  };

  const handleCancel = () => {
    setUsername(user.username || "");
    setEmail(user.email || "");
    setProfilePicture(user.picture || null);
    setEmailFrequency(user.userType||"daily");
    setChangesDitacted(false);
  };

  const handleSaveChanges = async () => {
    setIsLoading(true);
    try {
      const token = localStorage.getItem("jwt");
      if (!token) {
        throw new Error("Authentication token not found");
      }

      // Prepare update data
      const updateData = {
        id: user.id,
        name: username,
        email,
        picture: profilePicture,
        subscribed_alerts: user.subscribed_alerts,
        userType: emailFrequency,
      };
      console.log("updatedData", updateData);
      //  Make API call to update profile
      const response = await makeApiCall(endpoints.saveUserProfile, updateData, { Authorization: `Bearer ${token}` });
      console.log("response", response);
      if (response && response.isSuccess) {
        await fetchUserData();
      }

      // Show success message
      toast.success("Profile updated successfully!", { duration: 4000 });
      setChangesDitacted(false);
    } catch (error) {
      toast.error("Failed to update profile. Please try again after some time.");
      console.error("Error updating profile:", error);
      logError(`Error updating profile: ${error}`, "Profile.tsx", "handleSaveChanges");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ backgroundColor: "#F1F5FF" }}>
      <Navbar />
      <Container fluid className="container dashboard-container" style={{ padding: "7.5rem 0rem" }}>
        <Row className="justify-content-center">
          <Col xs={12} md={10} lg={6}>
            <div className="bg-white  rounded-4 p-4 shadow-sm" style={{ border: "1px solid rgba(13, 15, 23, 0.20)" }}>
              {/* Personal Info Section */}
              <div className="mb-3">
                <h3 className="mb-2 fw-bold fs-4">Personal Info</h3>
                <p className="text-muted fs-6">Update your personal details and notification setting here.</p>
                <div className="d-flex flex-column flex-md-row align-items-center gap-4 mt-4">
                  {/* Profile Photo */}
                  <div className="position-relative">
                    <div
                      style={{
                        width: "120px",
                        height: "120px",
                        borderRadius: "50%",
                        overflow: "hidden",
                        backgroundColor: "#f0f0f0",
                      }}
                    >
                      {profilePicture ? (
                        <img src={profilePicture} alt="Profile" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      ) : (
                        <div className="d-flex justify-content-center align-items-center w-100 h-100" style={{ backgroundColor: "#e6e6e6" }}>
                          <i className="bi bi-person" style={{ fontSize: "3rem", color: "#999" }}></i>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Upload Button */}
                </div>

                {/* Name and Email Form */}
                <Form className="mt-4">
                  <Form.Group className="mb-3">
                    <Form.Control
                      type="text"
                      value={username}
                      onChange={(e) => {setUsername(e.target.value);setChangesDitacted(true)}}
                      className=""
                      placeholder="Full Name"
                      style={{ boxShadow: "none", outline: "none", paddingTop: "0.75rem", paddingBottom: "0.75rem" }}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Control
                      type="email"
                      value={email}
                      onChange={(e) => {setEmail(e.target.value);setChangesDitacted(true)}}
                      className=""
                      placeholder="Email Address"
                      readOnly
                      style={{
                        boxShadow: "none",
                        outline: "none",
                        paddingTop: "0.75rem",
                        paddingBottom: "0.75rem",
                        color: "#6c757d",
                        backgroundColor: "#f8f9fa",
                        cursor: "default",
                        pointerEvents: "none",
                      }}
                    />
                  </Form.Group>
                </Form>
              </div>
              <div className="bg-white rounded-4 p-4 pb-1 shadow-sm mb-4" style={{ border: "1px solid rgba(13, 15, 23, 0.20)" }}>
                <div className="mb-4">
                  <h3 className="mb fw-bold fs-4">Notification Setting</h3>

                  <div className="mt-4 fs-6">
                    {user.subscribed_alerts.map((setting, index) => (
                      <div key={index} className="mb-3">
                        <Form.Check
                          type="checkbox"
                          id={`notification-${index}`}
                          label={
                            <div>
                              <div className="">{setting.alert_title}</div>
                            </div>
                          }
                          checked={setting.subscribed}
                          onChange={() => {handleNotificationChange(setting.document_id);setChangesDitacted(true)}}
                          className="d-flex align-items-start gap-2"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              {/* Email Frequency Setting */}
              <div className="bg-white rounded-4 p-4 pb-1 shadow-sm mb-4" style={{ border: "1px solid rgba(13, 15, 23, 0.20)" }}>
                <div className="mb-4">
                  <h3 className="fw-bold fs-4">Email Frequency</h3>
                  <p className="text-muted fs-6">Choose how often you would like to receive check-in reminder emails.</p>

                  <div className="mt-4 fs-6">
                    <Form.Group>
                      <div className="d-flex flex-column gap-2 mt-2">
                        <Form.Check
                          type="radio"
                          id="frequency-daily"
                          name="emailFrequency"
                          label={
                            <div>
                              <div className="fw-medium">Daily</div>
                              <small className="text-muted">Receive notification emails once per day</small>
                            </div>
                          }
                          checked={emailFrequency === "daily"}
                          onChange={() => {setEmailFrequency("daily");setChangesDitacted(true);}}
                          className="d-flex align-items-start gap-2"
                        />
                        <Form.Check
                          type="radio"
                          id="frequency-weekly"
                          name="emailFrequency"
                          label={
                            <div>
                              <div className="fw-medium">Weekly</div>
                              <small className="text-muted">Receive notification emails once per week</small>
                            </div>
                          }
                          checked={emailFrequency === "weekly"}
                          onChange={() => {setEmailFrequency("weekly");setChangesDitacted(true)}}
                          className="d-flex align-items-start gap-2"
                        />
                      </div>
                    </Form.Group>
                  </div>
                </div>
              </div>
              {/* Buttons */}
              <div className="d-flex justify-content-end gap-3">
                <Button className="reflection-nav-previous-button px-4 py-2" onClick={handleCancel} disabled={isLoading || !changesDitacted}>
                  Discard
                </Button>

                <Button className="px-4 py-2 signin-email-btn" onClick={handleSaveChanges} disabled={isLoading || !changesDitacted}>
                  {isLoading ? (
                    <>
                      <Spinner as="span" animation="border" size="sm" className="me-2" />
                      Saving...
                    </>
                  ) : (
                    "Save Changes"
                  )}
                </Button>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Profile;

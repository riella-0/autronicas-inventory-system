import { useNavigate } from "react-router-dom";
import { getUser, isAuthenticated } from "../utils/auth";

function RoleSelectPage() {
  const navigate = useNavigate();

  const handleRole = (role) => {
    // Check if user is authenticated
    if (isAuthenticated()) {
      // If already logged in, navigate based on their actual role
      const user = getUser();
      if (user) {
        if (user.role === 'admin') {
          navigate("/admin-dashboard");
        } else {
          navigate("/mechanic-dashboard");
        }
      } else {
        navigate("/login");
      }
    } else {
      // If not authenticated, store selected role and go to register
      localStorage.setItem('selectedRole', role);
      navigate("/register");
    }
  };

  return (
    <div className="RoleSelectPage">
      <div className="RoleSelectCard">
        <h1 className="RoleTitle">Select Your Role</h1>
        <p className="RoleSub">Choose how you want to continue</p>

        <div className="RoleOptions">
          <button className="RoleButton admin" onClick={() => handleRole("admin")}>
            <img src="/manager.png" alt="Admin Icon" className="RoleIcon" />
            Admin
          </button>

          <button className="RoleButton mechanic" onClick={() => handleRole("mechanic")}>
            <img src="/automobile-with-wrench.png" alt="Mechanic Icon" className="RoleIcon" />
            Mechanic
          </button>
        </div>
      </div>
    </div>
  );
}

export default RoleSelectPage;


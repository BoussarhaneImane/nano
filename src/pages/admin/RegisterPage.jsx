import { useState } from "react";
import { Toaster, toast } from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import loginImage from "../../assets/AM.png";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!email || !password || !confirmPassword) {
      toast.error("Veuillez remplir tous les champs.", {
        duration: 4000,
        position: "top-center",
      });
      return;
    }

    if (password.length < 6) {
      toast.error("Le mot de passe doit contenir au moins 6 caractères.", {
        duration: 4000,
        position: "top-center",
      });
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Les mots de passe ne correspondent pas.", {
        duration: 4000,
        position: "top-center",
      });
      return;
    }

    setIsLoading(true);

    try {
      const result = await register({ email, password });

      if (result.success) {
        toast.success(result.message || "Compte créé avec succès !", {
          duration: 2500,
          position: "top-center",
        });

        setTimeout(() => {
          if (result.requiresLogin) {
            navigate("/admin/login", { replace: true });
          } else {
            navigate("/admin/dashboard", { replace: true });
          }
        }, 1200);
      } else {
        toast.error(result.error || "Échec de l'inscription", {
          duration: 4000,
          position: "top-center",
        });
      }
    } catch (error) {
      const errorMsg =
        error?.response?.data?.message ||
        error?.message ||
        "Une erreur est survenue lors de l'inscription";
      toast.error(errorMsg, {
        duration: 4000,
        position: "top-center",
      });
      console.error("Erreur d'inscription:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Toaster />
      <div
        className="min-h-screen flex items-center justify-center p-4 relative bg-black"
        style={{
          backgroundImage: `url(${loginImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

        <div className="relative w-full max-w-5xl h-[650px] bg-black backdrop-blur-md rounded-3xl shadow-2xl flex flex-col md:flex-row items-stretch border border-gray-800 overflow-hidden z-10">
          <div className="relative flex-1 flex flex-col items-center justify-center px-8 md:px-10 py-8 md:py-12 bg-black w-full md:w-1/2">
            <div className="absolute top-6 left-1/2 -translate-x-1/2 flex flex-col items-center">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gray-800 border-4 border-gray-700 shadow-lg flex items-center justify-center overflow-hidden">
                <svg className="w-10 h-10 md:w-12 md:h-12 text-[#3dff0d]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4 8-4 8-4s8 0 8 4" />
                </svg>
              </div>
            </div>

            <div className="mt-16 md:mt-20 mb-6 md:mb-8 text-center">
              <span className="text-2xl md:text-3xl font-extrabold uppercase text-[#3dff0d] tracking-wide">
                Neuroscan
              </span>
              <p className="mt-2 text-gray-300 text-sm md:text-base">Créer un compte administrateur</p>
            </div>

            <form onSubmit={handleRegister} className="w-full flex flex-col gap-4 md:gap-5">
              <div>
                <label className="block text-base md:text-lg text-[#3dff0d] mb-2 font-semibold" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 md:px-5 py-3 rounded-3xl bg-gray-800 text-[#3dff0d] placeholder:text-gray-400 border border-gray-700 shadow-sm focus:ring-4 focus:ring-[#3dff0d]/40 focus:outline-none transition-all text-sm md:text-base"
                  placeholder="Entrez votre email"
                  required
                />
              </div>

              <div>
                <label className="block text-base md:text-lg text-[#3dff0d] mb-2 font-semibold" htmlFor="password">
                  Mot de passe
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 md:px-5 py-3 rounded-3xl bg-gray-800 text-[#3dff0d] placeholder:text-gray-400 border border-gray-700 shadow-sm focus:ring-4 focus:ring-[#3dff0d]/40 focus:outline-none transition-all pr-12 text-sm md:text-base"
                    placeholder="Créez un mot de passe"
                    required
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-[#3dff0d] focus:outline-none"
                    onClick={() => setShowPassword((prev) => !prev)}
                    tabIndex={-1}
                    aria-label="Afficher le mot de passe"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-base md:text-lg text-[#3dff0d] mb-2 font-semibold" htmlFor="confirmPassword">
                  Confirmer le mot de passe
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 md:px-5 py-3 rounded-3xl bg-gray-800 text-[#3dff0d] placeholder:text-gray-400 border border-gray-700 shadow-sm focus:ring-4 focus:ring-[#3dff0d]/40 focus:outline-none transition-all pr-12 text-sm md:text-base"
                    placeholder="Confirmez le mot de passe"
                    required
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-[#3dff0d] focus:outline-none"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    tabIndex={-1}
                    aria-label="Afficher la confirmation du mot de passe"
                  >
                    {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-[#3dff0d] hover:bg-[#2bb800] text-black font-bold py-3 rounded-full shadow-lg transition-all text-base md:text-lg tracking-wide mt-2 drop-shadow-xl focus:ring-4 focus:ring-[#3dff0d]/40 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-black"></div>
                    <span>Inscription...</span>
                  </div>
                ) : (
                  "S'inscrire"
                )}
              </button>

              <p className="text-center text-sm text-gray-300">
                Vous avez déjà un compte ? {" "}
                <Link to="/admin/login" className="text-[#3dff0d] hover:underline font-semibold">
                  Se connecter
                </Link>
              </p>
            </form>
          </div>

          <div className="hidden md:flex flex-1 w-1/2 bg-gray-900 relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <img
                src={loginImage}
                alt="Illustration inscription Neuroscan"
                className="w-full h-full object-cover rounded-xl shadow-lg"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-6">
              <div className="text-[#edffe9]">
                <h3 className="text-2xl font-bold mb-2">Rejoignez Neuroscan</h3>
                <p className="text-[#edffe9]/80">Créez votre compte pour accéder au système.</p>
              </div>
            </div>
          </div>

      
         
        </div>
      </div>
    </>
  );
}

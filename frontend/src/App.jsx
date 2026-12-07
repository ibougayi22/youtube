import { Routes, Route } from "react-router-dom"; 
import Accueil from "./pages/accueil";
import Abonnements from "./pages/abonnements";
import Historique from "./pages/historique";
import Playlists from "./pages/playlists";
import Vous from "./pages/vous";
import GererChaine from "./pages/gererChaine";
import PublierVideo from "./pages/publierVideo";
import VideoAimer from "./pages/videoAimer";
import ARegarderPlusTard from "./pages/aRegarderPlusTard";
import Connect from "./pages/connect";
import CreateAccount from "./pages/createAccount";
import Commentaire from "./pages/commentaire";
import UnePlaylist from "./pages/unePlaylist";
import UneVideo from "./pages/uneVideos";
import UneChaine from "./pages/uneChaine";
function App() {
  return (
    <Routes>
      <Route path="/" element={<Accueil />} />/*cool */
      <Route path="/abonnements" element={<Abonnements />} />
      <Route path="/historique" element={<Historique />} />/*cool*/
      <Route path="/playlists" element={<Playlists />} />
      /*ajouter gerer-playlist*/
      <Route path="/vous" element={<Vous />} />/*cool*/
      <Route path="/gerer-chaine" element={<GererChaine />} />/*cool */
      <Route path="/unePlaylist" element={<UnePlaylist />} />/*cool */
      <Route path="/publierVideo" element={<PublierVideo />} />/*cool */
      <Route path="/videoAimer" element={<VideoAimer />} />/*drop*/
      <Route path="/aRegarderPlusTard" element={<ARegarderPlusTard />} />
      <Route path="/createAccount" element={<CreateAccount />} />/*cool */
      <Route path="/connect" element={<Connect />} />/*cool */
      <Route path="/commentaire" element={<Commentaire/>}/>/*drop*/
      <Route path="/uneVideo" element={<UneVideo/>}/>/*cool */
      <Route path="/uneChaine" element={<UneChaine/>}/>/*cool */
    </Routes>
  );
}

export default App;

/**
 * pages.config.js - Page routing configuration
 * 
 * This file is AUTO-GENERATED. Do not add imports or modify PAGES manually.
 * Pages are auto-registered when you create files in the ./pages/ folder.
 * 
 * THE ONLY EDITABLE VALUE: mainPage
 * This controls which page is the landing page (shown when users visit the app).
 * 
 * Example file structure:
 * 
 *   import HomePage from './pages/HomePage';
 *   import Dashboard from './pages/Dashboard';
 *   import Settings from './pages/Settings';
 *   
 *   export const PAGES = {
 *       "HomePage": HomePage,
 *       "Dashboard": Dashboard,
 *       "Settings": Settings,
 *   }
 *   
 *   export const pagesConfig = {
 *       mainPage: "HomePage",
 *       Pages: PAGES,
 *   };
 * 
 * Example with Layout (wraps all pages):
 *
 *   import Home from './pages/Home';
 *   import Settings from './pages/Settings';
 *   import __Layout from './Layout.jsx';
 *
 *   export const PAGES = {
 *       "Home": Home,
 *       "Settings": Settings,
 *   }
 *
 *   export const pagesConfig = {
 *       mainPage: "Home",
 *       Pages: PAGES,
 *       Layout: __Layout,
 *   };
 *
 * To change the main page from HomePage to Dashboard, use find_replace:
 *   Old: mainPage: "HomePage",
 *   New: mainPage: "Dashboard",
 *
 * The mainPage value must match a key in the PAGES object exactly.
 */
import Analyze from './pages/Analyze';
import Chat from './pages/Chat';
import Database from './pages/Database';
import Education from './pages/Education';
import Home from './pages/Home';
import Presentation from './pages/Presentation';
import Privacy from './pages/Privacy';
import Profiles from './pages/Profiles';
import Progress from './pages/Progress';
import Settings from './pages/Settings';
import Terms from './pages/Terms';
import Transparency from './pages/Transparency';
import ProfileHelp from './pages/ProfileHelp';
import ClinicalStudies from './pages/ClinicalStudies';
import DataSources from './pages/DataSources';
import __Layout from './Layout.jsx';


export const PAGES = {
    "Analyze": Analyze,
    "Chat": Chat,
    "Database": Database,
    "Education": Education,
    "Home": Home,
    "Presentation": Presentation,
    "Privacy": Privacy,
    "Profiles": Profiles,
    "Progress": Progress,
    "Settings": Settings,
    "Terms": Terms,
    "Transparency": Transparency,
    "ProfileHelp": ProfileHelp,
    "ClinicalStudies": ClinicalStudies,
    "DataSources": DataSources,
}

export const pagesConfig = {
    mainPage: "Home",
    Pages: PAGES,
    Layout: __Layout,
};
import Domov from './pages/Domov.jsx'
import OMne from './pages/OMne.jsx'
import Skills from './pages/Skills.jsx'
import Projekty from './pages/Projekty.jsx'

export const routes = [
    { label: { sk: 'Domov', en: 'Home' }, path: '/', element: Domov },
    { label: { sk: 'O mne', en: 'About' }, path: '/o-mne', element: OMne },
    { label: { sk: 'Skills', en: 'Skills' }, path: '/skills', element: Skills },
    { label: { sk: 'Projekty', en: 'Projects' }, path: '/projekty', element: Projekty },
]
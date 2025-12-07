import React from "react";
import { NavLink, Outlet, Route, Routes, useNavigate, useParams,redirect, Navigate } from "react-router-dom";
import AuthGuard from "./auth-guard";


function ProtectedRoute({ roles=[] }: { roles?: string[] }) {
    let auth = { 'token': true }
    if (roles.length > 0) {
        // Implement role-based access control logic here
    }

    return (
        auth.token ? <Outlet /> : <Navigate to='/login' />
    )
}

const loader = async () => {
    const user = false;
    if (!user) {
        return redirect("/login");
    }
    return null;
};

function Login() {
    return (
        <div>
            <h2>Login Page</h2>
        </div>
    );
}

export default function AppRoutes() {
    return (
        <>
            <Routes>
                <Route path='/login' element={<Login />} />
                <Route path="/" loader={loader} element={<Home />} />
                <Route element={<ProtectedRoute  />}>
                    <Route path="/about" element={<About />}>
                        <Route path="team" element={<Team abc={123} id="team" />} />
                        <Route path="company"  element={<Company />} errorElement={<div>Not found</div>} />
                    </Route>
                </Route>

                <Route path="/contact/:id?" action={AuthGuard}  element={<Contact />} />
            </Routes>
        </>
    );
}

// Home Page Component
const Home = () => {
    const navigate = useNavigate();

    return (
        <div>
            <h2>Home Page</h2>
            <button onClick={() =>
                navigate("/contact")}>Go to Contact</button>
        </div>
    );
};

// About Page Component 
const About = () => (
    <div>
        <h2>About Page</h2>
        <nav>
            <ul>
                <li>
                    <NavLink to="team">Our Team</NavLink>
                </li>
                <li>
                    <NavLink to="company">Our Company</NavLink>
                </li>
            </ul>
        </nav>
        <Outlet />
    </div>
);

// Components for other pages
const Contact = () => {
    const  params  = useParams<{id?:string}>();
  //return <h1>Hello, {firstname}!</h1>;
    return <h2>Contact Page {params.id}</h2>;
};
const Team = ({ ...props }) => <h2>Team Page {JSON.stringify(props)}</h2>;
const Company = () => <h2>Company Page</h2>;
import React from "react";
function Header() {
    return (
        <section>
            <header>
                <h1>my travel blog</h1>
                <nav>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/about">About</a></li>
                        <li><a href="/contact">Contact</a></li>
                    </ul>
                </nav>
            </header>
        </section>
    );
}

export default Header;

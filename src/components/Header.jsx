import icon from "../assets/chef-claude-icon.png"

export default function Header() {
    return (
        <header>
            <img className="icon" src={icon} alt="icon" />
            <p className="title">Chef Claude</p>
        </header>
    )
}
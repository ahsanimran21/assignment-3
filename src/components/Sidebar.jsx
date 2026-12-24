import { useState } from 'react'
import {
  Calendar, ChevronDown, CircleUser, Files, Gift, Lock, Mail,
  MessageCircle, ReceiptText, ShoppingBag, Smile, Ticket,
} from 'lucide-react'

const menu = [
  {
    title: 'Apps',
    items: [
      { name: 'Ecommerce', icon: ShoppingBag, children: ['Products', 'Orders'] },
      { name: 'Chat', icon: MessageCircle },
      { name: 'Email', icon: Mail },
      { name: 'Calendar', icon: Calendar, children: ['Schedule', 'Events'] },
      { name: 'Todo', icon: Ticket },
      { name: 'Social', icon: Smile },
      { name: 'Contacts', icon: CircleUser },
      { name: 'Invoices', icon: ReceiptText, children: ['Invoice List', 'Invoice Details'] },
    ],
  },
  {
    title: 'Custom',
    items: [
      { name: 'Pages', icon: Files, children: ['Profile', 'Pricing'] },
      { name: 'Authentication', icon: Lock, children: ['Sign In', 'Sign Up'] },
      { name: 'Widgets', icon: Gift },
    ],
  },
]

export default function Sidebar({ page, onSelect, isOpen }) {
  const [expanded, setExpanded] = useState(null)

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      <div className="logo"><span>C</span> ContactHub</div>
      <nav>
        {menu.map((section) => (
          <div key={section.title}>
            <p className="menu-title">{section.title}</p>
            {section.items.map(({ name, icon: Icon, children }) => (
              <div key={name}>
                <button
                  className={`menu-item ${page === name ? 'active' : ''}`}
                  aria-expanded={children ? expanded === name : undefined}
                  onClick={() =>
                    children ? setExpanded(expanded === name ? null : name) : onSelect(name)
                  }
                >
                  <Icon size={18} />
                  <span>{name}</span>
                  {children && (
                    <ChevronDown size={15} className={`arrow ${expanded === name ? 'up' : ''}`} />
                  )}
                </button>
                {expanded === name && children.map((child) => (
                  <button
                    key={child}
                    className={`menu-item sub ${page === child ? 'active' : ''}`}
                    onClick={() => onSelect(child)}
                  >
                    {child}
                  </button>
                ))}
              </div>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  )
}

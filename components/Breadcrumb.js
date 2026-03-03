import Link from 'next/link';

const Breadcrumb = ({ items }) => {
    return (
        <div className="breadcrumb">
            <Link href="/">Home</Link>
            {items.map((item, index) => (
                <span key={index}>
                    {' » '}
                    {item.href ? (
                        <Link href={item.href}>{item.label}</Link>
                    ) : (
                        item.label
                    )}
                </span>
            ))}
        </div>
    );
};

export default Breadcrumb;

import { Link, useLocation } from 'react-router';

const Breadcrumbs = () => {
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);

    return (
        <nav aria-label="breadcrumb" className="text-gray-500 text-sm">
            <ol className="flex list-none gap-2">
                <li className="hover:underline">
                    <Link to="/">Home</Link>
                </li>
                {pathnames.map((value, index) => {
                    const last = index === pathnames.length - 1;
                    const to = `/${pathnames.slice(0, index + 1).join('/')}`;

                    return (
                        <li key={to}>
                            <span className="mx-2">/</span>
                            {last ? (
                                <span>{value.replace(/-/g, ' ').replace(/^./, char => char.toUpperCase())}</span>
                            ) : (
                                <Link to={to}>{value}</Link>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
};

export default Breadcrumbs;

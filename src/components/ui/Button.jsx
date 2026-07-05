export default function Button({className, children, textOnly, ...props}) {
    let styles = textOnly ? 'text-button' : 'button';
    styles += className ? ` ${className}` : '';

    return (
        <button className={styles} {...props}>
            {children}
        </button>
    );
}
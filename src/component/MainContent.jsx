import Item from "./Item";
import jokes from "../jokes";
function sum(a, b) {
    return a + b;
}
function MainContent() {
        const jokesJsx = jokes.map((item) => <Item {...item} sum={sum} />);

        return <>{jokesJsx}</>;

}

export default MainContent;

import {CodeObject} from "@interfaces/entities/blocks/code";


const ContentBlock = (props: CodeObject) => {
    return (
        <section className="py-5">
            <div className="container">
                <div
                    dangerouslySetInnerHTML={{
                        __html: props.code
                    }}
                />
            </div>
        </section>
    );
}

export default ContentBlock;
use spacetimedb::*;

#[spacetimedb::table(name = document, public)]
pub struct Document {
    #[primary_key]
    id: String,
    owner_id: Identity,
    title: String,
    content: String,
    updated_at: Timestamp,
}

#[spacetimedb::reducer]
pub fn create_document(ctx: &ReducerContext, id: String, title: String, content: String) {
    ctx.db.document().insert(Document {
        id,
        owner_id: ctx.sender,
        title,
        content,
        updated_at: ctx.timestamp,
    });
}

#[spacetimedb::reducer]
pub fn update_document(ctx: &ReducerContext, id: String, title: String, content: String) {
    if let Some(mut doc) = ctx.db.document().id().find(&id) {
        if doc.owner_id == ctx.sender {
            doc.title = title;
            doc.content = content;
            doc.updated_at = ctx.timestamp;
            ctx.db.document().id().update(doc);
        }
    }
}

#[spacetimedb::reducer]
pub fn delete_document(ctx: &ReducerContext, id: String) {
    if let Some(doc) = ctx.db.document().id().find(&id) {
        if doc.owner_id == ctx.sender {
            ctx.db.document().id().delete(&id);
        }
    }
}

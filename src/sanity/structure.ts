import type { StructureResolver } from 'sanity/structure';

export const structure: StructureResolver = (S) =>
	S.list()
		.title('Portfolio Content')
		.items([
			S.listItem()
				.title('Pages')
				.child(
					S.list()
						.title('Pages')
						.items([
							S.listItem()
								.title('Home Page')
								.id('homePage')
								.child(S.document().schemaType('homePage').documentId('homePage')),
							S.listItem()
								.title('Work Page')
								.id('workPage')
								.child(S.document().schemaType('workPage').documentId('workPage')),
						]),
				),
			S.divider(),
			S.documentTypeListItem('project').title('Projects'),
		]);

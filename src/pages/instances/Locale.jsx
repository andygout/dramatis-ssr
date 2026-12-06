import { App, InstanceFacet, InstanceLinksList, MaterialsList } from '../../components/index.js';

const Locale = (props) => {
	const { currentPath, documentTitle, pageTitle, locale } = props;

	const { model, surLocales, subLocales, materials } = locale;

	return (
		<App currentPath={currentPath} documentTitle={documentTitle} pageTitle={pageTitle} model={model}>
			{surLocales?.length > 0 && (
				<InstanceFacet labelText="Is within">
					<InstanceLinksList instances={surLocales} />
				</InstanceFacet>
			)}

			{subLocales?.length > 0 && (
				<InstanceFacet labelText="Contains">
					<InstanceLinksList instances={subLocales} />
				</InstanceFacet>
			)}

			{materials?.length > 0 && (
				<InstanceFacet labelText="Materials as setting">
					<MaterialsList materials={materials} />
				</InstanceFacet>
			)}
		</App>
	);
};

export default Locale;

import { useEffect, useState } from "react";
import Tagify from "@yaireo/tagify";
import type { TagData, TagifySettings } from "@yaireo/tagify";
import "@yaireo/tagify/dist/tagify.css";
import "./TaggedInput.module.css"
import { Callsign } from "@site/src/classes/Callsign";

interface Props {
	id: string;
	className?: string;
	placeholder?: string;
	regex?: RegExp;
	value?: string;
	onChange?: (value: string) => void;
}

export default function TaggedInput({ id, className, placeholder, regex, value, onChange }: Props) {
	const [hasErrors, setHasErrors] = useState(false);

	const handleChange = (e: any) => {
		onChange?.(e.target.value);
	};

	useEffect(() => {
		const isAllowed = (v: string): boolean => (regex ?? /.*/).test(v);

		const settings: TagifySettings = {
			delimiters: ",|;| ",
			keepInvalidTags: true,
			editTags: 1,
			validate: (tag: TagData) => {
				const callsign = new Callsign(tag.value);
				tag.value = callsign.root;
				return isAllowed(tag.value) ? true : `Invalid callsign`
			},
			originalInputValueFormat: (values: TagData[]) => values.map((v) => v.value).join(","),
		};

		const el: HTMLInputElement = document.querySelector(`#${id}`)!;
		const tagify = new Tagify(el, settings);
		return () => tagify.destroy();
	}, [])

	return (
		<>
			<input
				id={id}
				type="text"
				className={`${className}`}
				onChange={handleChange}
				placeholder={placeholder}
				value={value}
            />
			{hasErrors && <p role="alert">Fix or remove the highlighted callsign.</p>}
		</>
	);
}
describe("vitest setup", () => {
	it("runs with jsdom environment", () => {
		expect(typeof document).toBe("object");
	});
});
